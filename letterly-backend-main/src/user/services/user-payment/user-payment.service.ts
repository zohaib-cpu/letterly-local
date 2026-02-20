import {
  BadGatewayException,
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { UserReq } from 'src/auth/types/user-req.type';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { PAYMENT_PROCESSOR } from 'src/payments/constants/payment-processor.constant';
import { PaymentProcessDto } from 'src/payments/dto/payment-process.dto';
import { StripeService } from 'src/payments/services/stripe.service';
import { EnrollToCourseDto } from 'src/programs/dto/enroll-to-course.dto';
import { EnrollmentService } from 'src/programs/services/enrollment.service';
import {
  UserPaymentCheckoutDto,
  UserPaymentDto,
} from 'src/user/dto/user-payment.dto';
import { UserCourse } from 'src/user/entities/user-course.entity';
import { UserPayment } from 'src/user/entities/user-payment.entity';
import { UserCourseService } from 'src/user/services/user-course/user-course.service';
import { In, IsNull, JsonContains, Not, Or, Repository } from 'typeorm';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { getStaticUserId, getStaticUserTypeId } from '../../../helpers/user';
import { AdminPaymentDto } from '../../../payments/dto/admin-payment.dto';
import { PaymentFetchDto } from '../../../payments/dto/payment-fetch.dto';
import { PaymentProcessIntentDto } from '../../../payments/dto/payment-process-intent.dto';
import { USER_TYPE } from '../../constants/user-type.constant';
import { UserService } from '../user/user.service';

@Injectable()
export class UserPaymentService {
  constructor(
    @InjectRepository(UserPayment)
    private readonly userPaymentRepository: Repository<UserPayment>,
    @InjectRepository(UserCourse)
    private readonly userCourseRepository: Repository<UserCourse>,
    private readonly userCourseService: UserCourseService,
    @Inject(forwardRef(() => StripeService))
    private readonly stripeService: StripeService,
    private readonly enrollmentService: EnrollmentService,
    @Inject(forwardRef(() => UserService))
    private readonly userService: UserService,
  ) {}

  async processPayment(
    organization: OrganizationDto,
    user: UserReq,
    query: PaymentProcessDto,
  ): Promise<UserPaymentDto> {
    if (getStaticUserTypeId(user) === USER_TYPE.PARENT) {
      throw new BadRequestException('Only students can be assigned to courses');
    }

    const student = await this.userService.findOne(
      Number(getStaticUserId(user)),
      null,
      false,
    );

    // Fetch all unpaid user courses
    const userCourses = await this.userCourseService.findAll(
      organization,
      user,
      { skip: 0, take: 1000, paid: false },
    );

    if (!userCourses.data.length) {
      throw new BadRequestException('No unpaid user courses found');
    }

    // Calculate total amount and update user payment
    const calculatedAmount = userCourses.data.reduce(
      (acc, course) => acc + course.costChargedUSD,
      0,
    );

    // Generate new user payment for all unpaid courses
    let userPayment = this.userPaymentRepository.create({
      user: { id: getStaticUserId(user) },
      ...(Number(user.userType) === USER_TYPE.PARENT && {
        parent: { id: getStaticUserId(user, true) },
      }),
      paymentProcessor: { id: PAYMENT_PROCESSOR.STRIPE },
      paymentUSD: calculatedAmount, // Store actual amount (may be $0 with promo codes)
    });

    userPayment = await this.userPaymentRepository.save(userPayment);

    // Connect all unpaid courses with new user payment
    await this.userCourseRepository.update(
      { id: In(userCourses.data.map((course) => course.id)) },
      { userPayment },
    );

    // Clean up not completed user payments
    await this.userPaymentRepository.delete({
      id: Not(userPayment.id),
      user: { id: getStaticUserId(user) },
      parent: { id: getStaticUserId(user, true) },
      paymentPending: true,
      paymentDate: IsNull(),
    });

    // Create payment processor checkout session
    const checkoutSession = await this.stripeService.createCheckoutSession(
      organization,
      user,
      userCourses.data,
      query,
      student,
      await this.userCourseService.getUserCoursesAndClasses(userCourses.data),
    );

    if (checkoutSession.amount_total !== Math.round(calculatedAmount * 100)) {
      throw new BadGatewayException('Total amount mismatch');
    }

    userPayment = await this.userPaymentRepository.save({
      ...userPayment,
      detailedFields: {
        stripeCheckoutSessionId: checkoutSession.id,
      },
    });

    return plainToInstance(
      UserPaymentCheckoutDto,
      { ...userPayment, checkout: checkoutSession },
      { excludeExtraneousValues: true },
    );
  }

  async processPaymentIntent(
    organization: OrganizationDto,
    user: UserReq,
    query: PaymentProcessIntentDto,
  ): Promise<{ client_secret: string; paymentIntentId: string }> {
    const student = await this.userService.findOne(
      Number(query.studentId || getStaticUserId(user)),
      null,
      false,
    );

    // Fetch all unpaid user courses
    const userCourses = await this.userCourseService.findAll(
      organization,
      user,
      { skip: 0, take: 1000, paid: false },
    );

    if (!userCourses.data.length) {
      throw new BadRequestException(
        `No unpaid user courses found. Note: The selected course might have been previously purchased for this user.`,
      );
    }

    // Calculate total amount and update user payment
    const calculatedAmount = userCourses.data.reduce(
      (acc, course) => acc + course.costChargedUSD,
      0,
    );

    // Generate new user payment for all unpaid courses
    let userPayment = this.userPaymentRepository.create({
      user: { id: getStaticUserId(user) },
      ...(Number(user.userType) === USER_TYPE.PARENT && {
        parent: { id: getStaticUserId(user, true) },
      }),
      paymentProcessor: { id: PAYMENT_PROCESSOR.STRIPE } as any, // Fix: ensure correct type
      paymentUSD: calculatedAmount, // Store actual amount (may be $0 with promo codes)
      paymentPending: true,
      paymentDate: null,
      detailedFields: {},
    });

    userPayment = await this.userPaymentRepository.save(userPayment);

    // Connect all unpaid courses with new user payment
    await this.userCourseRepository.update(
      { id: In(userCourses.data.map((course) => course.id)) },
      { userPayment },
    );

    // Clean up not completed user payments
    await this.userPaymentRepository.delete({
      id: Not(userPayment.id),
      user: { id: getStaticUserId(user) },
      paymentPending: true,
    });

    // Create payment intent
    const paymentIntent = await this.stripeService.createPaymentIntent(
      organization,
      user,
      userCourses.data,
      query,
      student,
      calculatedAmount * 100,
      await this.userCourseService.getUserCoursesAndClasses(userCourses.data),
    );

    userPayment = await this.userPaymentRepository.save({
      ...userPayment,
      detailedFields: {
        ...(userPayment.detailedFields || {}),
        stripePaymentIntentId: paymentIntent.id,
      },
    });

    return {
      client_secret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    };
  }

  async completePayment(
    paymentId: string,
    enroll: boolean = true,
  ): Promise<void> {
    const userPayment = await this.userPaymentRepository.findOne({
      where: {
        detailedFields: Or(
          JsonContains({ stripeCheckoutSessionId: paymentId }),
          JsonContains({ stripePaymentIntentId: paymentId }),
        ),
      },
    });

    if (!userPayment) {
      throw new BadRequestException('User payment not found');
    }

    await this.userPaymentRepository.save({
      ...userPayment,
      paymentDate: new Date(),
      paymentPending: false,
    });

    if (enroll) {
      // Enroll user to all courses
      const userCourses = await this.userCourseRepository.find({
        where: { userPayment: { id: userPayment.id } },
        relations: ['organization', 'course', 'user', 'user.userType'],
      });

      for await (const userCourse of userCourses) {
        if (
          Number(userCourse.user.userType.id) === Number(USER_TYPE.PARENT) ||
          Number(userCourse.user.userType.id) === Number(USER_TYPE.GUARDIAN)
        ) {
          continue;
        }

        await this.enrollmentService.enrollStudentToCourse(
          plainToInstance(
            EnrollToCourseDto,
            {
              classIds: userCourse.classIds.map((classId) => Number(classId)),
              courseId: userCourse.course.id,
              studentId: userCourse.user.id,
            },
            { excludeExtraneousValues: true },
          ),
          userCourse.organization,
          false,
        );
      }
    }
  }

  // Admin
  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: PaymentFetchDto,
  ): Promise<PageDto<AdminPaymentDto>> {
    const query = this.userPaymentRepository.createQueryBuilder('userPayment');

    query.leftJoinAndSelect('userPayment.user', 'user');
    query.leftJoinAndSelect('user.userType', 'userType');
    query.leftJoinAndSelect('user.userEmail', 'userEmail');
    query.leftJoinAndSelect('user.userPhone', 'userPhone');

    query.leftJoinAndSelect('userPayment.paymentProcessor', 'paymentProcessor');
    query.leftJoinAndSelect('userPayment.userCourses', 'userCourses');

    query.leftJoinAndSelect('userCourses.course', 'course');
    query.leftJoinAndSelect('userCourses.promoCode', 'promoCode');

    query.where('user.organizationId = :organizationId', {
      organizationId: organization.id,
    });

    query
      .orderBy('userPayment.createdAt', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (pageOptionsDto.purchaseDateStart) {
      query.andWhere('userPayment.createdAt >= :purchaseDateStart', {
        purchaseDateStart: pageOptionsDto.purchaseDateStart,
      });
    }

    if (pageOptionsDto.purchaseDateEnd) {
      query.andWhere('userPayment.createdAt <= :purchaseDateEnd', {
        purchaseDateEnd: pageOptionsDto.purchaseDateEnd,
      });
    }

    if (pageOptionsDto.userId) {
      query.andWhere('user.id = :userId', {
        userId: pageOptionsDto.userId,
      });
    }

    if (pageOptionsDto.courseId) {
      query.andWhere('userCourses.courseId = :courseId', {
        courseId: pageOptionsDto.courseId,
      });
    }

    const itemCount = await query.getCount();
    const { entities } = await query.getRawAndEntities();

    for await (const entity of entities) {
      entity.userCourses = await this.userCourseRepository.find({
        where: { userPayment: { id: entity.id } },
        relations: ['course', 'promoCode'],
      });
    }

    return new PageDto(
      AdminPaymentDto,
      plainToInstance(AdminPaymentDto, entities, {
        excludeExtraneousValues: true,
      }),
      new PageMetaDto({ itemCount, pageOptionsDto }),
    );
  }

  async findOne(paymentId: string): Promise<UserPayment> {
    return await this.userPaymentRepository.findOne({
      where: {
        detailedFields: Or(
          JsonContains({ stripeCheckoutSessionId: paymentId }),
          JsonContains({ stripePaymentIntentId: paymentId }),
        ),
      },
    });
  }
}
