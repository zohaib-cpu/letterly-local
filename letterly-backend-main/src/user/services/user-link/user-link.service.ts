import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import {
  Equal,
  In,
  IsNull,
  MoreThan,
  Not,
  Or,
  QueryRunner,
  Repository,
  Brackets,
} from 'typeorm';
import { SUBMISSION_STATUS_TYPE } from '../../../assignments/constants/submission-status-type.constant';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { USER_LINK_OBJECT_TYPE } from '../../constants/user-link-object-type.constant';
import { USER_LINK_STATUS } from '../../constants/user-link-status.constant';
import {
  USER_LINK_TYPE,
  USER_LINK_TYPE_PARENT_GUARDIAN,
} from '../../constants/user-link-type.constant';
import { CreateUserLinkDto } from '../../dto/create-user-link.dto';
import { MyStudentsDto } from '../../dto/my-students.dto';
import { UserLinkObjectType } from '../../entities/user-link-object-type.entity';
import { UserLink } from '../../entities/user-link.entity';
import { MyChildrenDto } from '../../dto/my-children.dto';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { PendingRelationDto } from '../../dto/pending-relation.dto';
import { plainToInstance } from 'class-transformer';
import { StatusDto } from '../../../common/dto/status.dto';
import { FetchChildrenDto } from '../../dto/fetch-children.dto';
import { AdminCreateUserRelationshipDto } from '../../dto/admin-create-user-relationship.dto';
import { USER_TYPE } from '../../../user/constants/user-type.constant';
@Injectable()
export class UserLinkService {
  constructor(
    @InjectRepository(UserLink)
    private readonly userLinkRepository: Repository<UserLink>,
    @InjectRepository(UserLinkObjectType)
    private readonly userLinkObjectTypeRepository: Repository<UserLinkObjectType>,
  ) { }

  async getGuardiansId(studentId: number, onlyIDs: boolean = true) {
    const userLinks = await this.userLinkRepository.find({
      where: {
        from: { id: studentId },
        userLinkType: {
          id: In(Object.values(USER_LINK_TYPE_PARENT_GUARDIAN)),
        },
        userLinkObjectType: {
          code: USER_LINK_OBJECT_TYPE.USER,
        },
        userLinkStatus: {
          id: In([
            USER_LINK_STATUS.ACTIVE,
            USER_LINK_STATUS.PENDING,
            USER_LINK_STATUS.INVITED,
          ]),
        },
        expirationDate: Or(MoreThan(new Date()), IsNull()),
      },
      relations: [
        'userLinkType',
        'userLinkObjectType',
        'userLinkType.relationshipType',
      ],
    });

    if (onlyIDs) {
      return userLinks.reduce((acc, userLink) => {
        acc[userLink.id] = userLink.toId;
        return acc;
      }, {});
    } else {
      const data = userLinks.reduce((acc, userLink) => {
        acc[userLink.toId] = {
          id: userLink.id,
          toId: userLink.toId,
          userLinkType: userLink.userLinkType,
        };
        return acc;
      }, {});

      return data;
    }
  }

  async createRelationship(createUserLinkDto: AdminCreateUserRelationshipDto) {
    const relationship = await this.userLinkRepository.findOne({
      where: {
        from: { id: createUserLinkDto.studentId },
        toId: createUserLinkDto.parentId,
      },
    });

    if (relationship) {
      await this.userLinkRepository.update(relationship.id, {
        userLinkType: { id: createUserLinkDto.userLinkType },
        userLinkStatus: { id: USER_LINK_STATUS.ACTIVE },
        expirationDate: null,
        daysRemaining: null,
      });

      return { status: true };
    }

    const userLinkObjectType = await this.userLinkObjectTypeRepository.findOne({
      where: { code: USER_LINK_OBJECT_TYPE.USER },
    });

    if (!userLinkObjectType) {
      throw new NotFoundException('User link object type not found');
    }

    await this.userLinkRepository.save({
      from: { id: createUserLinkDto.studentId },
      toId: createUserLinkDto.parentId,
      userLinkType: { id: createUserLinkDto.userLinkType },
      userLinkObjectType: userLinkObjectType,
      userLinkStatus: { id: USER_LINK_STATUS.ACTIVE },
    });

    return { status: true };
  }

  async create(queryRunner: QueryRunner, createUserLinkDto: CreateUserLinkDto) {
    if (!queryRunner) {
      throw new BadRequestException('Query runner is required');
    }

    const userLinkObjectType = await queryRunner.manager.findOne(
      UserLinkObjectType,
      {
        where: { code: createUserLinkDto.userLinkObjectType },
      },
    );

    if (!userLinkObjectType) {
      throw new NotFoundException('User link object type not found');
    }

    const userLink = queryRunner.manager.create(UserLink, {
      from: { id: createUserLinkDto.fromId },
      toId: createUserLinkDto.toId,
      userLinkType: { id: Number(createUserLinkDto.userLinkType) },
      userLinkObjectType: userLinkObjectType,
      userLinkStatus: { id: Number(createUserLinkDto.userLinkStatus) },
      expirationDate: createUserLinkDto.expirationDate,
    });

    return await queryRunner.manager.save(UserLink, userLink);
  }

  async delete(queryRunner: QueryRunner, id: number) {
    if (!queryRunner) {
      throw new BadRequestException('Query runner is required');
    }

    return await queryRunner.manager.delete(UserLink, id);
  }

  async userCanPerformBookmarkAction(
    typeCode: string,
    userId: number,
    relationshipId: number,
  ): Promise<boolean> {
    const userLink = await this.userLinkRepository.findOne({
      where: {
        from: { id: userId },
        toId: relationshipId,
        userLinkStatus: { id: Number(USER_LINK_STATUS.ACTIVE) },
        userLinkObjectType: { code: typeCode },
      },
      relations: ['userLinkType', 'userLinkObjectType'],
    });

    return !!userLink;
  }

  async getEffectiveCoachId(
    studentId: number,
    assignmentId: number,
  ): Promise<number> {
    const queryBuilder = this.userLinkRepository.createQueryBuilder('userLink');

    // Get the effective coach for the specific assignment
    const coachLink = await queryBuilder
      .select(
        'CASE ' +
        'WHEN studentClassCoach.id IS NOT NULL THEN studentClassCoach.coachId ' +
        'WHEN class.coachId IS NOT NULL THEN class.coachId ' +
        'WHEN classTopic.coachId IS NOT NULL THEN classTopic.coachId ' +
        'WHEN directLink.id IS NOT NULL THEN directLink.toId ' +
        'ELSE NULL END',
        'coachId',
      )
      .addSelect(
        'CASE ' +
        'WHEN studentClassCoach.id IS NOT NULL THEN 1 ' +
        'WHEN class.coachId IS NOT NULL THEN 2 ' +
        'WHEN classTopic.coachId IS NOT NULL THEN 3 ' +
        'WHEN directLink.id IS NOT NULL THEN 4 ' +
        'ELSE 5 END',
        'priority',
      )
      // Join to get the assignment's class and topic
      .innerJoin('assignment', 'assignment', 'assignment.id = :assignmentId', {
        assignmentId,
      })
      .innerJoin(
        'class_topic',
        'classTopic',
        'classTopic.id = assignment.classTopicId',
      )
      .innerJoin('class', 'class', 'class.id = classTopic.classId')

      // 1. Student-Class Coach (highest priority)
      .leftJoin(
        'user_link',
        'studentClassLink',
        'studentClassLink.fromId = :studentId AND studentClassLink.toId = class.id AND studentClassLink.userLinkTypeId = :studentClassLinkType AND studentClassLink.userLinkStatusId = :activeLinkStatus AND (studentClassLink.expirationDate IS NULL OR studentClassLink.expirationDate >= :now)',
        {
          studentId,
          studentClassLinkType: USER_LINK_TYPE.STUDENT_CLASS,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
          now: new Date(),
        },
      )
      .leftJoin(
        'user_class_coach',
        'studentClassCoach',
        'studentClassCoach.userId = :studentId AND studentClassCoach.classId = class.id AND studentClassCoach.deletedAt IS NULL',
        { studentId },
      )

      // 2. Direct coach relationship (lowest priority)
      .leftJoin(
        'user_link',
        'directLink',
        'directLink.fromId = :studentId AND directLink.userLinkTypeId = :studentCoachLinkType AND directLink.userLinkStatusId = :activeLinkStatus AND (directLink.expirationDate IS NULL OR directLink.expirationDate >= :now)',
        {
          studentId,
          studentCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
          now: new Date(),
        },
      )

      // Main WHERE clause - coach is connected to this student through any of the above methods
      .where('userLink.fromId = :studentId', { studentId })
      .andWhere(
        new Brackets((qb) => {
          // 1. Student-Class Coach (highest priority)
          qb.where('studentClassCoach.coachId IS NOT NULL');

          // 2. Class Coach (if no student-class coach)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId IS NOT NULL',
          );

          // 3. Class Topic Coach (if no student-class coach or class coach)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId IS NOT NULL',
          );

          // 4. Direct coach relationship (lowest priority)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId IS NULL ' +
            'AND directLink.id IS NOT NULL',
          );
        }),
      )
      .orderBy('priority', 'ASC')
      .limit(1)
      .distinct(true)
      .getRawOne();

    if (!coachLink) {
      throw new NotFoundException(
        'No effective coach found for this assignment',
      );
    }

    return coachLink.coachId;
  }

  async findAllLinkedClassIds(
    userId: number,
    organizationId: number | null = null,
    languageId: number | null = null,
  ): Promise<number[]> {
    const queryBuilder = this.userLinkRepository
      .createQueryBuilder('ul')
      .select('DISTINCT ul.toId', 'classId')
      .innerJoin('user_link_type', 'ult', 'ul.userLinkTypeId = ult.id')
      .innerJoin(
        'user_link_object_type',
        'ulot',
        'ul.userLinkObjectTypeId = ulot.id',
      )
      .innerJoin('class', 'c', 'ul.toId = c.id')
      .innerJoin('user_link_status', 'uls', 'ul.userLinkStatusId = uls.id')
      .where('ul.fromId = :userId', { userId })
      .andWhere('ult.code = :linkTypeCode', { linkTypeCode: 'STUDENT_CLASS' })
      .andWhere('ulot.code = :objectTypeCode', { objectTypeCode: 'class' })
      .andWhere('uls.code = :statusCode', { statusCode: 'ACTIVE' })
      .andWhere(
        '(ul.expirationDate IS NULL OR ul.expirationDate > :expirationDate)',
        {
          expirationDate: new Date(),
        },
      );

    if (organizationId) {
      queryBuilder.andWhere('c.organizationId = :organizationId', {
        organizationId,
      });
    }

    if (languageId) {
      queryBuilder.andWhere('c.languageId = :languageId', { languageId });
    }

    const classIds = await queryBuilder.getRawMany();

    if (classIds.length === 0) {
      return [];
    }

    return classIds.map((row) => Number(row.classId));
  }

  async findMyStudents(
    coachId: number,
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<MyStudentsDto>> {
    const queryBuilder = this.userLinkRepository.manager
      .createQueryBuilder()
      .select('user.id', 'user_id')
      .addSelect('user.firstName', 'student_firstName')
      .addSelect('user.lastName', 'student_lastName')
      .addSelect('MAX(directLink.id)', 'userLink_id')
      .addSelect('studentClassCoach.id', 'student_class_coach_id')
      .addSelect('classCoach.id', 'class_with_coach_id')
      .addSelect('classTopicCoach.id', 'class_topic_with_coach_id')
      .addSelect(
        'COUNT(CASE WHEN assignmentStatus.submissionStatusTypeId != :statusCompleted THEN 1 END)',
        'assignmentsCount',
      )
      .addSelect(
        'COUNT(CASE WHEN assignmentStatus.submissionStatusTypeId = :statusWaitingForFeedback THEN 1 END)',
        'waitingForFeedbackCount',
      )
      .addSelect(
        'MIN(CASE WHEN (assignmentStatus.submissionStatusTypeId = :statusWorking OR assignmentStatus.submissionStatusTypeId = :statusNotStarted) THEN assignment.dueDate END)',
        'earliestDueDate',
      )
      .addSelect(
        'MIN(CASE WHEN assignmentStatus.submissionStatusTypeId = :statusWaitingForFeedback THEN assignment.dueDate END)',
        'earliestFeedbackDate',
      )
      // Start with the user base table
      .from('user', 'user')
      .setParameter('coachId', coachId)

      // Join for student-class relationships
      .leftJoin(
        'user_link',
        'studentClassLink',
        'studentClassLink.fromId = user.id AND studentClassLink.userLinkTypeId = :studentClassLinkType AND studentClassLink.userLinkStatusId = :activeLinkStatus AND (studentClassLink.expirationDate IS NULL OR studentClassLink.expirationDate >= :now)',
        {
          studentClassLinkType: USER_LINK_TYPE.STUDENT_CLASS,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
          now: new Date(),
        },
      )

      // Join to classes to check for class coach
      .leftJoin('class', 'class', 'class.id = studentClassLink.toId')

      // Get class topics for the student's classes
      .leftJoin('class_topic', 'classTopic', 'classTopic.classId = class.id')
      .leftJoinAndSelect('classTopic.coach', 'classTopicCoach')
      .leftJoinAndSelect('class.coach', 'classCoach')

      // Student-class coach relationships (highest priority)
      .leftJoin(
        'user_class_coach',
        'userClassCoach',
        'userClassCoach.userId = user.id AND userClassCoach.classId = class.id AND userClassCoach.deletedAt IS NULL',
      )
      .leftJoinAndSelect('userClassCoach.coach', 'studentClassCoach')

      // Direct student-coach user link relationship (lowest priority)
      .leftJoin(
        'user_link',
        'directLink',
        'directLink.fromId = user.id AND directLink.userLinkTypeId = :studentCoachLinkType AND directLink.userLinkStatusId = :activeLinkStatus AND (directLink.expirationDate IS NULL OR directLink.expirationDate >= :now)',
        {
          studentCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
          now: new Date(),
        },
      )
      .leftJoin('user', 'linkedCoach', 'linkedCoach.id = directLink.toId')
      .leftJoin(
        'user_link_object_type',
        'directLinkObjectType',
        'directLink.userLinkObjectTypeId = directLinkObjectType.id AND directLinkObjectType.code = :userLinkObjectTypeCode',
        {
          userLinkObjectTypeCode: USER_LINK_OBJECT_TYPE.USER,
        },
      )

      // Join to assignment data for statistics
      .leftJoin(
        'assignment_status',
        'assignmentStatus',
        'assignmentStatus.userId = user.id',
      )
      .leftJoin(
        'assignment',
        'assignment',
        'assignment.id = assignmentStatus.assignmentId',
      )

      // Main WHERE clause - student is connected to this coach through any of the above methods
      .where(
        // '(class.active = :active AND class.deletedAt IS NULL AND (class.endAt IS NULL OR class.endAt >= :now))',
        '(class.active = :active AND class.deletedAt IS NULL AND class.startAt <= :now AND (class.endAt IS NULL OR class.endAt >= :now))',
        {
          active: true,
          now: new Date(),
        },
      )
      .andWhere(
        '(studentClassCoach.id = :coachId OR ' +
        '(studentClassCoach.id IS NULL AND classCoach.id = :coachId) OR ' +
        '(studentClassCoach.id IS NULL AND classCoach.id IS NULL AND classTopicCoach.id = :coachId) OR ' +
        '(studentClassCoach.id IS NULL AND classCoach.id IS NULL AND classTopicCoach.id IS NULL AND linkedCoach.id = :coachId))',
      )

      // Set parameters for the status filters
      .setParameter('statusCompleted', SUBMISSION_STATUS_TYPE.COMPLETE)
      .setParameter('statusWorking', SUBMISSION_STATUS_TYPE.WORKING)
      .setParameter('statusNotStarted', SUBMISSION_STATUS_TYPE.NOT_STARTED)
      .setParameter(
        'statusWaitingForFeedback',
        SUBMISSION_STATUS_TYPE.SUBMITTED,
      )

      // Group by for aggregates
      .groupBy('user.id')
      .addGroupBy('user.firstName')
      .addGroupBy('user.lastName')
      .addGroupBy('studentClassCoach.id')
      .addGroupBy('classCoach.id')
      .addGroupBy('classTopicCoach.id')
      .addGroupBy('linkedCoach.id');

    // Apply pagination
    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    queryBuilder.distinct(true);

    const itemCount = await queryBuilder.getCount();
    const { entities, raw } = await queryBuilder.getRawAndEntities();

    const output = entities.map((entity) => {
      const rawStudentData = raw.find((r) => r.user_id === entity.id);

      if (!rawStudentData) {
        return;
      }

      // Determine coach type based on hierarchy
      let coachType = null;
      if (rawStudentData.student_class_coach_id) {
        coachType = 'Student Class Coach';
      } else if (rawStudentData.class_with_coach_id) {
        coachType = 'Class Coach';
      } else if (rawStudentData.class_topic_with_coach_id) {
        coachType = 'Lesson Coach';
      } else if (rawStudentData.userLink_id) {
        coachType = 'User Assigned Coach';
      }

      return {
        id: rawStudentData.userLink_id || null,
        studentId: rawStudentData.user_id,
        firstName: rawStudentData.student_firstName,
        lastName: rawStudentData.student_lastName,
        coachType: coachType,
        assignmentsCount: Number(rawStudentData.assignmentsCount || 0),
        waitingForFeedbackCount: Number(
          rawStudentData.waitingForFeedbackCount || 0,
        ),
        earliestDueDate: rawStudentData.earliestDueDate,
        earliestFeedbackDate: rawStudentData.earliestFeedbackDate,
      };
    });

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(MyStudentsDto, output, pageMetaDto);
  }

  async findMyChildren(
    organization: OrganizationDto,
    parentId: number,
    pageOptionsDto: FetchChildrenDto,
  ): Promise<PageDto<MyChildrenDto>> {
    const queryBuilder = this.userLinkRepository.createQueryBuilder('userLink');

    queryBuilder
      .select(['userLink.id', 'from.id'])
      .where('userLink.toId = :parentId', { parentId })
      .andWhere('userLink.userLinkTypeId IN (:...userLinkTypeIds)', {
        userLinkTypeIds: Object.values(USER_LINK_TYPE_PARENT_GUARDIAN),
      })
      .andWhere('user_link_object_type.code = :userLinkObjectTypeCode', {
        userLinkObjectTypeCode: USER_LINK_OBJECT_TYPE.USER,
      })
      .andWhere(
        '(userLink.expirationDate IS NULL OR userLink.expirationDate >= :expirationDate)',
        {
          expirationDate: new Date(),
        },
      )
      .innerJoinAndSelect('userLink.userLinkType', 'userLinkType')
      .innerJoinAndSelect(
        'user_link_object_type',
        'user_link_object_type',
        'userLink.userLinkObjectTypeId = user_link_object_type.id',
      )
      .innerJoinAndSelect('userLink.from', 'from')
      .innerJoinAndSelect('from.userEmail', 'userEmail')
      .innerJoinAndSelect('userLink.userLinkStatus', 'userLinkStatus');

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    if (pageOptionsDto.includePendingRelations === true) {
      queryBuilder.andWhere(
        'userLink.userLinkStatusId IN (:...userLinkStatusIds)',
        {
          userLinkStatusIds: [
            USER_LINK_STATUS.PENDING,
            USER_LINK_STATUS.INVITED,
            USER_LINK_STATUS.ACTIVE,
          ],
        },
      );
    } else {
      queryBuilder.andWhere('userLink.userLinkStatusId = :userLinkStatusId', {
        userLinkStatusId: USER_LINK_STATUS.ACTIVE,
      });
    }

    const itemCount = await queryBuilder.getCount();

    const { entities } = await queryBuilder.getRawAndEntities();
    const output = [];

    for (const entity of entities) {
      output.push({
        id: entity.id,
        studentId: entity.from.id,
        firstName: entity.from.firstName,
        lastName: entity.from.lastName,
        email: entity.from.userEmail.email,
        relation: entity.userLinkType.description,
        linkStatus: {
          id: entity.userLinkStatus.id,
          code: entity.userLinkStatus.code,
          status: entity.userLinkStatus.status,
        },
      });
    }

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(MyChildrenDto, output, pageMetaDto);
  }

  async canParentAccessStudent(
    parentId: number,
    studentId: number,
  ): Promise<boolean> {
    const userLink = await this.userLinkRepository.findOne({
      where: {
        from: { id: studentId },
        toId: parentId,
        userLinkType: {
          id: In(Object.values(USER_LINK_TYPE_PARENT_GUARDIAN)),
        },
        userLinkObjectType: {
          code: USER_LINK_OBJECT_TYPE.USER,
        },
        userLinkStatus: {
          id: In([
            USER_LINK_STATUS.ACTIVE,
            USER_LINK_STATUS.PENDING,
            USER_LINK_STATUS.INVITED,
          ]),
        },
        expirationDate: Or(MoreThan(new Date()), IsNull()),
      },
    });

    return !!userLink;
  }

  async findAllLinkedStudentIds(
    organization: OrganizationDto,
    coachId: number,
  ): Promise<number[]> {
    const queryBuilder = this.userLinkRepository
      .createQueryBuilder('userLink')
      .select('DISTINCT student.id', 'studentId')
      .innerJoin('user', 'student', 'student.id = userLink.fromId')
      .innerJoin('student.userType', 'studentUserType')
      .andWhere('studentUserType.id = :studentUserType', {
        studentUserType: USER_TYPE.STUDENT,
      })

      // Join for student-class relationships
      .leftJoin(
        'user_link',
        'studentClassLink',
        'studentClassLink.fromId = student.id AND studentClassLink.userLinkTypeId = :studentClassLinkType AND studentClassLink.userLinkStatusId = :activeLinkStatus',
        {
          studentClassLinkType: USER_LINK_TYPE.STUDENT_CLASS,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
        },
      )
      .leftJoin('class', 'class', 'class.id = studentClassLink.toId')
      .leftJoin(
        'user_class_coach',
        'studentClassCoach',
        'studentClassCoach.userId = student.id AND studentClassCoach.classId = class.id AND studentClassCoach.deletedAt IS NULL',
      )
      .leftJoin('class_topic', 'classTopic', 'classTopic.classId = class.id')

      // Join for direct coach relationships
      .leftJoin(
        'user_link',
        'directLink',
        'directLink.fromId = student.id AND directLink.userLinkTypeId = :studentCoachLinkType AND directLink.userLinkStatusId = :activeLinkStatus',
        {
          studentCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
        },
      )
      .setParameter('coachId', coachId)

      // Main WHERE clause - student is connected to this coach through any valid relationship
      .where(
        new Brackets((qb) => {
          // 1. Student-Class Coach (highest priority)
          qb.where('studentClassCoach.coachId = :coachId')

            // 2. Class Coach (if no student-class coach)
            .orWhere(
              'studentClassCoach.id IS NULL AND class.coachId = :coachId',
            )

            // 3. Class Topic Coach (if no student-class coach or class coach)
            .orWhere(
              'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId = :coachId',
            )

            // 4. Direct coach relationship (lowest priority)
            .orWhere(
              'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId IS NULL AND directLink.id IS NOT NULL',
            );
        }),
      )
      .andWhere(
        '(studentClassLink.expirationDate IS NULL OR studentClassLink.expirationDate >= :now)',
        { now: new Date() },
      )
      .andWhere(
        '(directLink.expirationDate IS NULL OR directLink.expirationDate >= :now)',
        { now: new Date() },
      );

    const studentIds = await queryBuilder.getRawMany();

    if (studentIds.length === 0) {
      return [];
    }
    return studentIds.map((row) => Number(row.studentId));
  }

  async getPendingUsers(
    organization: OrganizationDto,
    parentId: number,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<PendingRelationDto>> {
    const userLinkObjectType = await this.userLinkObjectTypeRepository.findOne({
      where: { code: USER_LINK_OBJECT_TYPE.USER },
    });

    const queryBuilder = this.userLinkRepository.createQueryBuilder('userLink');

    queryBuilder.where('userLink.toId = :parentId', { parentId });
    queryBuilder.innerJoinAndSelect('userLink.from', 'from');
    queryBuilder.innerJoinAndSelect('from.userEmail', 'userEmail');

    queryBuilder.andWhere(
      'userLink.userLinkStatusId IN (:...userLinkStatusIds)',
      {
        userLinkStatusIds: [USER_LINK_STATUS.PENDING, USER_LINK_STATUS.INVITED],
      },
    );

    queryBuilder.andWhere(
      'userLink.userLinkObjectTypeId = :userLinkObjectTypeId',
      {
        userLinkObjectTypeId: userLinkObjectType.id,
      },
    );
    queryBuilder.andWhere('userLink.hash IS NOT NULL');

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const pendingUsers = await queryBuilder.getMany();

    const output = pendingUsers.map((userLink) => {
      return {
        firstName: userLink.from.firstName,
        middleName: userLink?.from?.middleName,
        lastName: userLink.from.lastName,
        hash: userLink?.hash,
        createdAt: userLink.createdAt,
        updatedAt: userLink.updatedAt,
      };
    });

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      PendingRelationDto,
      plainToInstance(PendingRelationDto, output, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async acceptRelation(hash: string): Promise<StatusDto> {
    if (!hash || hash.length !== 10) {
      throw new BadRequestException('Provided hash is invalid');
    }

    const userLink = await this.userLinkRepository.findOne({
      where: {
        hash: Equal(hash),
        userLinkStatus: In([
          USER_LINK_STATUS.PENDING,
          USER_LINK_STATUS.INVITED,
        ]),
      },
      relations: ['userLinkType', 'userLinkStatus', 'from'],
    });

    if (!userLink) {
      throw new NotFoundException('User link not found');
    }

    const data = await this.userLinkRepository.update(userLink.id, {
      userLinkStatus: { id: USER_LINK_STATUS.ACTIVE },
    });

    if (data.affected === 0) {
      throw new BadRequestException('User link not found or not updated');
    }

    return { status: true, details: { userId: userLink.from.id } };
  }

  async findRelationBetweenParentAndStudent(
    parentId: number,
    studentId: number,
  ): Promise<UserLink> {
    const userLinkObjectType = await this.userLinkObjectTypeRepository.findOne({
      where: { code: USER_LINK_OBJECT_TYPE.USER },
    });

    const userLink = await this.userLinkRepository.findOne({
      where: {
        from: { id: studentId },
        toId: parentId,
        userLinkStatus: In([
          USER_LINK_STATUS.PENDING,
          USER_LINK_STATUS.INVITED,
        ]),
        userLinkObjectType: { id: userLinkObjectType.id },
        userLinkType: In(Object.values(USER_LINK_TYPE_PARENT_GUARDIAN)),
        hash: Not(IsNull()),
      },
      relations: ['userLinkType', 'userLinkStatus'],
    });

    if (!userLink) {
      throw new NotFoundException('User link not found');
    }

    return userLink;
  }

  async bulkSuspendUserLinksByClass(classId: number): Promise<number> {
    const result = await this.userLinkRepository
      .createQueryBuilder()
      .update(UserLink)
      .set({
        userLinkStatus: { id: USER_LINK_STATUS.SUSPENDED },
      })
      .where('toId = :classId', { classId })
      .andWhere('userLinkTypeId = :userLinkTypeId', {
        userLinkTypeId: USER_LINK_TYPE.STUDENT_CLASS,
      })
      .andWhere('userLinkStatusId = :userLinkStatusId', {
        userLinkStatusId: USER_LINK_STATUS.ACTIVE,
      })
      .execute();

    return result.affected || 0;
  }
}
