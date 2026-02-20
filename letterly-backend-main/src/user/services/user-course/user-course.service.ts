import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { UserReq } from 'src/auth/types/user-req.type';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { PromoCode } from 'src/payments/entities/promo-code.entity';
import { CourseDto } from 'src/programs/dto/course/course.dto';
import { CoursesService } from 'src/programs/services/courses.service';
import { CreateUserCourseDto } from 'src/user/dto/create-user-course.dto';
import { GetUserCoursesDto } from 'src/user/dto/get-user-courses.dto';
import { UserCourseDto } from 'src/user/dto/user-course.dto';
import { QueryRunner, Repository, SelectQueryBuilder } from 'typeorm';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { getStaticUserId, getStaticUserTypeId } from '../../../helpers/user';
import { UserCourse } from '../../entities/user-course.entity';
import { UserPayment } from '../../entities/user-payment.entity';
import { UserBillingDto } from '../../dto/user-billing.dto';
import { GetUserBillingDto } from '../../dto/get-billing.dto';
import { USER_TYPE } from '../../constants/user-type.constant';
import { UserLinkService } from '../user-link/user-link.service';
import { Course } from 'src/programs/entities/course.entity';
import { PageFetchWithSearchDto } from 'src/common/dto/page-fetch-with-search.dto';
import { ClassService } from '../../../classes/services/classes.service';
import { CreateUserCourseDtoV2 } from '../../dto/create-user-course-v2.dto';
import { DB_TABLES } from '../../../config/db-tables';
import { ClassCourseService } from '../../../programs/services/class-course.service';
import { COURSE_CLASS_SELECTOR } from '../../../programs/constants/course-class-selector.constant';
@Injectable()
export class UserCourseService {
  constructor(
    @InjectRepository(UserCourse)
    private readonly userCourseRepository: Repository<UserCourse>,
    @InjectRepository(UserPayment)
    private readonly userPaymentRepository: Repository<UserPayment>,
    @InjectRepository(Course)
    private readonly courseRepository: Repository<Course>,
    private readonly courseService: CoursesService,
    private readonly userLinkService: UserLinkService,
    private readonly classService: ClassService,
    private readonly classCourseService: ClassCourseService,
  ) {}

  async getBilling(
    organization: OrganizationDto,
    user: UserReq,
    pageOptionsDto: GetUserBillingDto,
  ): Promise<PageDto<UserBillingDto>> {
    const queryBuilder = this.userPaymentRepository
      .createQueryBuilder('userPayment')
      .withDeleted()
      .leftJoinAndSelect('userPayment.userCourses', 'userCourses')
      .leftJoinAndSelect('userCourses.course', 'course')
      .leftJoinAndSelect('userCourses.tutoringSubject', 'tutoringSubject')
      .leftJoinAndSelect('userCourses.promoCode', 'promoCode')
      .leftJoinAndSelect('course.program', 'program')
      .leftJoinAndSelect('userPayment.parent', 'parent')
      .leftJoinAndSelect('userPayment.user', 'user')
      .orderBy('userPayment.createdAt', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (Number(user.userType) === USER_TYPE.PARENT) {
      queryBuilder.where('userPayment.parentId = :parentId', {
        parentId: getStaticUserId(user, true),
      });
    } else {
      queryBuilder.where(
        'userPayment.userId = :userId AND userPayment.parentId IS NULL',
        {
          userId: getStaticUserId(user),
        },
      );
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      UserBillingDto,
      plainToInstance(
        UserBillingDto,
        entities.map((entity) => ({
          ...entity,
        })),
        { excludeExtraneousValues: true },
      ),
      pageMetaDto,
    );
  }

  async findAll(
    organization: OrganizationDto,
    user: UserReq,
    pageOptionsDto: GetUserCoursesDto,
  ): Promise<PageDto<UserCourseDto>> {
    const queryBuilder = this.userCourseRepository
      .createQueryBuilder('userCourse')
      .withDeleted()
      .orderBy('userCourse.createdAt', pageOptionsDto.order)
      .innerJoinAndSelect('userCourse.course', 'course')
      .innerJoinAndSelect('course.program', 'program')
      .leftJoinAndSelect('userCourse.promoCode', 'promoCode')
      .leftJoinAndSelect('userCourse.tutoringSubject', 'tutoringSubject')
      .where('userCourse.userId = :userId', {
        userId: getStaticUserId(user),
      })
      .andWhere('course.active = :active', { active: true })
      .andWhere('userCourse.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    this.usePaidQuery(queryBuilder, pageOptionsDto.paid);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      UserCourseDto,
      plainToInstance(
        UserCourseDto,
        entities.map((entity) => ({
          ...entity,
          paid: this.isUserCoursePaid(entity),
          paymentDate: entity?.userPayment?.paymentDate,
        })),
        { excludeExtraneousValues: true },
      ),
      pageMetaDto,
    );
  }

  async findAvailableCourses(
    organization: OrganizationDto,
    studentId: number,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<CourseDto>> {
    const queryBuilder = this.courseRepository
      .createQueryBuilder('course')
      .withDeleted()
      .where('course.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere(
        'NOT EXISTS (SELECT 1 FROM user_course userCourse WHERE userCourse."courseId" = course.id AND userCourse."userId" = :userId)',
        {
          userId: studentId,
        },
      );

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('course.courseName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    queryBuilder
      .orderBy('course.createdAt', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const courses = await queryBuilder.getMany();

    const itemCount = await queryBuilder.getCount();

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      CourseDto,
      plainToInstance(CourseDto, courses, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async createByCourseIdV2(
    organization: OrganizationDto,
    user: UserReq,
    createUserCourseDto: CreateUserCourseDtoV2,
  ): Promise<PageDto<UserCourseDto>> {
    const queryRunner =
      this.userCourseRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    if (getStaticUserTypeId(user) === USER_TYPE.PARENT) {
      throw new BadRequestException('Only students can be assigned to courses');
    }

    try {
      await this.removeNotPaidUserCourses(organization, user, queryRunner);

      for (const userCourse of createUserCourseDto.userCourses) {
        await this.createByCourseId(
          organization,
          user,
          userCourse,
          queryRunner,
        );
      }

      await queryRunner.commitTransaction();

      return await this.findAll(organization, user, new GetUserCoursesDto());
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async removeNotPaidUserCourses(
    organization: OrganizationDto,
    user: UserReq,
    queryRunner?: QueryRunner,
  ) {
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.userCourseRepository.manager.connection.createQueryRunner(
          'master',
        );
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      await queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(DB_TABLES.USER_COURSE)
        .where('organizationId = :organizationId', {
          organizationId: organization.id,
        })
        .andWhere('userId = :userId', {
          userId: getStaticUserId(user),
        })
        .andWhere(
          `(
          NOT EXISTS (
            SELECT 1 FROM user_payment up 
            WHERE up.id = "${DB_TABLES.USER_COURSE}"."userPaymentId"
          ) OR 
          EXISTS (
            SELECT 1 FROM user_payment up 
            WHERE up.id = "${DB_TABLES.USER_COURSE}"."userPaymentId" 
            AND up."paymentPending" = :pending 
            AND up."paymentDate" IS NULL
          )
        )`,
          { pending: true },
        )
        .execute();
      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }
    } catch (err) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw err;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async createByCourseId(
    organization: OrganizationDto,
    user: UserReq,
    createUserCourseDto: CreateUserCourseDto,
    queryRunner?: QueryRunner,
  ) {
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.userCourseRepository.manager.connection.createQueryRunner(
          'master',
        );
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      const course = await this.courseService.findOne(
        organization,
        createUserCourseDto.courseId,
        true,
        queryRunner,
      );

      let userCourse = await this.findUserCourseByCourse(
        organization,
        user,
        course,
        queryRunner,
      );

      // We need to validate if class exists and can be used
      if (createUserCourseDto.classIds) {
        for (const classId of createUserCourseDto.classIds) {
          if (
            !(await this.classService.classExistsAndActive(classId)) ||
            !(await this.classCourseService.existsByClassIdAndCourseId(
              classId,
              course.id,
            ))
          ) {
            throw new BadRequestException(
              `Class with ID "${classId}" does not exist or is not active`,
            );
          }
        }
      }

      // Delete promo code if it exists for the user
      await this.deletePromoCode(organization, user, queryRunner);

      userCourse = queryRunner.manager.create(UserCourse, {
        organization: { id: organization.id },
        user: { id: getStaticUserId(user) },
        classIds: createUserCourseDto.classIds,
        course: { id: course.id },
        baseCostUSD: course.costUSD,
        costChargedUSD: course.costUSD,
      });

      userCourse = await queryRunner.manager.save(UserCourse, userCourse);

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return plainToInstance(
        UserCourseDto,
        { ...userCourse, paid: this.isUserCoursePaid(userCourse) },
        { excludeExtraneousValues: true },
      );
    } catch (err) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw err;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async deleteByCourseId(
    organization: OrganizationDto,
    user: UserReq,
    courseId: number,
  ) {
    const course = await this.courseService.findOne(organization, courseId);

    const userCourse = await this.findUserCourseByCourse(
      organization,
      user,
      course,
    );

    if (!userCourse) {
      throw new BadRequestException('User course does not exist');
    }

    if (this.isUserCoursePaid(userCourse)) {
      throw new BadRequestException('User course was already paid');
    }

    // Delete promo code if it exists for the user
    await this.deletePromoCode(organization, user);

    await this.userCourseRepository.delete(userCourse.id);
  }

  async cleanupUserCourse(organization: OrganizationDto, user: UserReq) {
    // Remove all unpaid user courses for the user
    await this.removeNotPaidUserCourses(organization, user);
  }

  async findOneByCourseId(
    organization: OrganizationDto,
    user: UserReq,
    courseId: number,
    paid?: boolean,
  ) {
    const queryBuilder = this.userCourseRepository
      .createQueryBuilder('userCourse')
      .where('userCourse.userId = :userId', { userId: getStaticUserId(user) })
      .andWhere('userCourse.courseId = :courseId', { courseId })
      .andWhere('userCourse.organizationId = :organizationId', {
        organizationId: organization.id,
      });

    this.usePaidQuery(queryBuilder, paid);

    return await queryBuilder.getOne();
  }

  async applyPromoCode(
    organization: OrganizationDto,
    user: UserReq,
    promoCodes: PromoCode[],
  ): Promise<PageDto<UserCourseDto>> {
    const queryBuilder = this.userCourseRepository
      .createQueryBuilder('userCourse')
      .innerJoinAndSelect('userCourse.course', 'course')
      .where('userCourse.userId = :userId', { userId: getStaticUserId(user) })
      .andWhere('userCourse.organizationId = :organizationId', {
        organizationId: organization.id,
      });

    this.usePaidQuery(queryBuilder, false);

    // Get all user courses that need promo codes applied
    const userCourses = await queryBuilder.getMany();

    for await (const userCourse of userCourses) {
      // Find matching promo code for this course
      const matchingPromoCode = promoCodes.find(
        (promoCode) =>
          !promoCode.course || promoCode.course.id === userCourse.course.id,
      );

      if (matchingPromoCode) {
        userCourse.costChargedUSD = this.calculateCostChargedUSD(
          userCourse,
          matchingPromoCode,
        );
        userCourse.promoCode = matchingPromoCode;
        await this.userCourseRepository.save(userCourse);
      }
    }

    return await this.findAll(
      organization,
      user,
      new GetUserCoursesDto({ paid: false }),
    );
  }

  async deletePromoCode(
    organization: OrganizationDto,
    user: UserReq,
    queryRunner?: QueryRunner,
  ) {
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.userCourseRepository.manager.connection.createQueryRunner(
          'master',
        );
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      const queryBuilder = queryRunner.manager
        .createQueryBuilder(UserCourse, 'userCourse')
        .where('userCourse.userId = :userId', { userId: getStaticUserId(user) })
        .andWhere('userCourse.organizationId = :organizationId', {
          organizationId: organization.id,
        });

      this.usePaidQuery(queryBuilder, false);

      const userCourses = await queryBuilder.getMany();

      for await (const userCourse of userCourses) {
        userCourse.costChargedUSD = userCourse.baseCostUSD;
        userCourse.promoCode = null;
        await queryRunner.manager.save(userCourse);
      }

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return await this.findAll(
        organization,
        user,
        new GetUserCoursesDto({ paid: false }),
      );
    } catch (err) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw err;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  private async findUserCourseByCourse(
    organization: OrganizationDto,
    user: UserReq,
    course: CourseDto,
    queryRunner?: QueryRunner,
  ) {
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.userCourseRepository.manager.connection.createQueryRunner(
          'master',
        );
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      const queryBuilder = queryRunner.manager
        .createQueryBuilder(UserCourse, 'userCourse')
        .innerJoinAndSelect('userCourse.course', 'course')
        .innerJoinAndSelect('course.program', 'program')
        .leftJoinAndSelect('userCourse.tutoringSubject', 'tutoringSubject')
        .leftJoinAndSelect('userCourse.userPayment', 'userPayment')
        .where('course.id = :courseId', { courseId: course.id })
        .andWhere('userCourse.userId = :userId', {
          userId: getStaticUserId(user),
        })
        .andWhere('userCourse.organizationId = :organizationId', {
          organizationId: organization.id,
        });

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return await queryBuilder.getOne();
    } catch (err) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw err;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  private usePaidQuery(
    queryBuilder: SelectQueryBuilder<UserCourse>,
    paid?: boolean | null,
  ): SelectQueryBuilder<UserCourse> {
    queryBuilder.leftJoinAndSelect('userCourse.userPayment', 'userPayment');

    if (paid === undefined || paid === null) {
      return;
    }

    if (paid) {
      queryBuilder.andWhere(
        '(userPayment.paymentDate IS NOT NULL AND userPayment.paymentPending = false)',
      );
    } else {
      queryBuilder.andWhere(
        '(userPayment.paymentDate IS NULL OR userPayment.paymentPending = true)',
      );
    }
  }

  private calculateCostChargedUSD(
    { baseCostUSD }: UserCourse,
    { discountPercentage, discountValue }: PromoCode,
  ) {
    if (discountPercentage) {
      const discount = baseCostUSD * (discountPercentage / 100);
      const cost = baseCostUSD - discount;
      return Math.max(0, parseFloat(cost.toFixed(2)));
    }

    if (discountValue) {
      const cost = baseCostUSD - discountValue;
      return Math.max(0, parseFloat(cost.toFixed(2)));
    }

    return baseCostUSD;
  }

  private isUserCoursePaid(userCourse: UserCourse): boolean {
    return !!(
      userCourse.userPayment &&
      userCourse.userPayment.paymentDate &&
      !userCourse.userPayment.paymentPending
    );
  }

  // function that get all courses and classes for a user
  async getUserCoursesAndClasses(userCourses: UserCourseDto[]) {
    const output: {
      courseNames: string[];
      courseIds: number[];
      classNames: string[];
      classIds: number[];
    } = {
      courseNames: [],
      courseIds: [],
      classNames: [],
      classIds: [],
    };

    if (userCourses.length === 0) {
      return output;
    }

    for (const userCourse of userCourses) {
      output.courseNames.push(userCourse.course.courseName);
      output.courseIds.push(userCourse.course.id);

      if (
        Number(userCourse.course.classSelector) ===
        COURSE_CLASS_SELECTOR.SELECT_ALL
      ) {
        // get all classes for the course
        const classes = await this.classCourseService.findAllByCourseId(
          userCourse.course.id,
        );

        for (const classCourse of classes) {
          if (classCourse?.class?.id && classCourse?.class?.className) {
            output.classNames.push(classCourse.class.className);
            output.classIds.push(classCourse.class.id);
          }
        }
      }

      if (userCourse.classIds.length > 0) {
        if (
          Number(userCourse.course.classSelector) ===
            COURSE_CLASS_SELECTOR.SELECT_MORE_THAN_ONE ||
          Number(userCourse.course.classSelector) ===
            COURSE_CLASS_SELECTOR.SELECT_ONE ||
          Number(userCourse.course.classSelector) ===
            COURSE_CLASS_SELECTOR.SELECT_ONE_BY_DATE
        ) {
          for (const classId of userCourse.classIds) {
            const classCourse =
              await this.classCourseService.findOneByClassId(classId);

            if (classCourse?.class?.id && classCourse?.class?.className) {
              output.classNames.push(classCourse.class.className);
              output.classIds.push(classCourse.class.id);
            }
          }
        }
      }
    }

    return output;
  }
}
