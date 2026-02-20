import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { UserCourse } from 'src/user/entities/user-course.entity';
import { UserPayment } from 'src/user/entities/user-payment.entity';
import { Repository } from 'typeorm';
import { ClassService } from '../../../classes/services/classes.service';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { AdminUpdatedPaymentDto } from '../../../payments/dto/admin-updated-payment.dto';
import { PaymentFetchDto } from '../../../payments/dto/payment-fetch.dto';

@Injectable()
export class UserPaymentAdminService {
  constructor(
    @InjectRepository(UserPayment)
    private readonly userPaymentRepository: Repository<UserPayment>,
    @InjectRepository(UserCourse)
    private readonly userCourseRepository: Repository<UserCourse>,
    @Inject(forwardRef(() => ClassService))
    private readonly classService: ClassService,
  ) {}

  // Admin
  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: PaymentFetchDto,
  ): Promise<PageDto<AdminUpdatedPaymentDto>> {
    const query = this.userPaymentRepository.createQueryBuilder('userPayment');

    // Include deleted rows
    query.withDeleted();

    // Essential user information
    query.leftJoinAndSelect('userPayment.user', 'user');
    query.leftJoinAndSelect('user.userEmail', 'userEmail');

    // Parent information (optional)
    query.leftJoinAndSelect('userPayment.parent', 'parent');
    query.leftJoinAndSelect('parent.userEmail', 'parentUserEmail');

    // Payment processor information
    query.leftJoinAndSelect('userPayment.paymentProcessor', 'paymentProcessor');

    // Course information (essential for program/course/class details)
    query.leftJoinAndSelect('userPayment.userCourses', 'userCourses');
    query.leftJoinAndSelect('userCourses.course', 'course');
    query.leftJoinAndSelect('course.program', 'program');
    query.leftJoinAndSelect('userCourses.promoCode', 'promoCode');

    query.where('user.organizationId = :organizationId', {
      organizationId: organization.id,
    });

    if (pageOptionsDto.programId) {
      query.andWhere('program.id = :programId', {
        programId: pageOptionsDto.programId,
      });
    }

    if (pageOptionsDto.courseId) {
      query.andWhere('course.id = :courseId', {
        courseId: pageOptionsDto.courseId,
      });
    }

    if (pageOptionsDto.classId) {
      query.andWhere(
        "userCourses.classIds IS NOT NULL AND :classId = ANY(string_to_array(userCourses.classIds, ',')::int[])",
        {
          classId: pageOptionsDto.classId,
        },
      );
    }

    if (pageOptionsDto.purchaseDateStart) {
      query.andWhere('userPayment.paymentDate >= :purchaseDateStart', {
        purchaseDateStart: pageOptionsDto.purchaseDateStart,
      });
    }

    if (pageOptionsDto.purchaseDateEnd) {
      query.andWhere('userPayment.paymentDate <= :purchaseDateEnd', {
        purchaseDateEnd: pageOptionsDto.purchaseDateEnd,
      });
    }

    if (pageOptionsDto.isPaid !== null) {
      query.andWhere('userPayment.paymentPending = :isPaid', {
        isPaid: pageOptionsDto.isPaid,
      });
    }

    if (pageOptionsDto.userId) {
      query.andWhere('user.id = :userId', {
        userId: pageOptionsDto.userId,
      });
    }

    if (pageOptionsDto.search) {
      const searchTerm = `%${pageOptionsDto.search}%`;
      query.andWhere(
        `(
          user.fullUserName ILIKE :searchTerm OR
          parent.fullUserName ILIKE :searchTerm OR
          course.courseName ILIKE :searchTerm OR
          program.programName ILIKE :searchTerm OR
          "userPayment"."detailedFields"->>'stripePaymentIntentId' ILIKE :searchTerm OR
          "userPayment"."detailedFields"->>'stripeCheckoutSessionId' ILIKE :searchTerm
        )`,
        { searchTerm },
      );
    }

    // Get count before applying pagination
    const itemCount = await query.getCount();

    // Apply pagination and ordering for the actual results
    query
      .orderBy('userPayment.createdAt', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const { entities } = await query.getRawAndEntities();
    const output: AdminUpdatedPaymentDto[] = [];

    for await (const entity of entities) {
      const classId = entity.userCourses[0]?.classIds?.[0];
      let className = 'N/A';

      if (classId) {
        className = await this.classService.getClassName(classId);
      }

      output.push(
        plainToInstance(
          AdminUpdatedPaymentDto,
          {
            id: entity.id,
            studentFullName: entity.user.fullUserName,
            studentEmail: entity.user.userEmail.email,
            programName:
              entity.userCourses[0]?.course?.program?.programName || 'N/A',
            courseName: entity.userCourses[0]?.course?.courseName || 'N/A',
            className: className,
            paymentId:
              entity.detailedFields?.stripePaymentIntentId ||
              entity.detailedFields?.stripeCheckoutSessionId ||
              'N/A',
            parentFullName: entity.parent?.fullUserName || 'N/A',
            parentEmail: entity.parent?.userEmail?.email || 'N/A',
            paymentUSD: entity.paymentUSD,
            paymentDate: entity.paymentDate,
            paymentPending: entity.paymentPending,
            promoCode: entity.userCourses[0]?.promoCode?.promoCode || 'N/A',
            createdAt: entity.createdAt,
          },
          {
            excludeExtraneousValues: false,
          },
        ),
      );
    }

    return new PageDto(
      AdminUpdatedPaymentDto,
      output.map((item) =>
        plainToInstance(AdminUpdatedPaymentDto, item, {
          excludeExtraneousValues: true,
        }),
      ),
      new PageMetaDto({ itemCount, pageOptionsDto }),
    );
  }
}
