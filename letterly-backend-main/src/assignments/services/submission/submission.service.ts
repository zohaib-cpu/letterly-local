import {
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { QueryRunner, Repository, SelectQueryBuilder } from 'typeorm';
import { ClassTopicDto } from '../../../classes/dto/class-topic/class-topic.dto';
import { ClassDto } from '../../../classes/dto/class/classes.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { UploadAssetDocumentDto } from '../../../common/dto/upload-asset-document.dto';
import { DOCUMENT_ACCESS_PERMISSION } from '../../../documents/constants/document-access-permission.constant';
import { DOCUMENT_LINK_ID_TYPE } from '../../../documents/constants/document-link-id-type.constant';
import { DocumentDto } from '../../../documents/dto/document/document.dto';
import { DocumentService } from '../../../documents/services/document/document.service';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { USER_LINK_TYPE } from '../../../user/constants/user-link-type.constant';
import { USER_TYPE } from '../../../user/constants/user-type.constant';
import { SimpleUserDto } from '../../../user/dto/simple-user.dto';
import { UserDto } from '../../../user/dto/user.dto';
import { User } from '../../../user/entities/user.entity';
import { UserLinkService } from '../../../user/services/user-link/user-link.service';
import { UserContext } from '../../../user/services/user/user-context.service';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../../constants/assignment-overall-status-type.constant';
import { ASSIGNMENT_TYPE } from '../../constants/assignment-type.constant';
import { FEEDBACK_KNOWLEDGE_POINT_SOURCE } from '../../constants/feedback-knowledge-point-source.constant';
import { SUBMISSION_STATUS_TYPE } from '../../constants/submission-status-type.constant';
import { SUBMISSION_TYPE_USAGE_TYPE } from '../../constants/submission-type-usage-type.constant';
import { SUBMISSION_TYPE } from '../../constants/submission-type.constant';
import { AssignmentDto } from '../../dto/assignment/assignment.dto';
import { FeedbackGradeDto } from '../../dto/feedback/feedback-grade.dto';
import { FeedbackKnowledgePointDto } from '../../dto/feedback/feedback-knowledge-point.dto';
import { StudentAssignmentStatusMatrixRequestDto } from '../../dto/submission/student-assignment-status-matrix-request.dto';
import {
  StudentAssignmentStatusDto,
  StudentAssignmentStatusMatrixResponseDto,
} from '../../dto/submission/student-assignment-status-matrix-response.dto';
import { SubmissionGlobalDto } from '../../dto/submission/submission-global.dto';
import { SubmissionSearchDto } from '../../dto/submission/submission-search.dto';
import { SubmissionTypeDto } from '../../dto/submission/submission-type.dto';
import { SubmissionDto } from '../../dto/submission/submission.dto';
import { SubmitSubmissionDto } from '../../dto/submission/submit-submission.dto';
import { UpdateSubmissionDto } from '../../dto/submission/update-submission.dto';
import { AssignmentStatus } from '../../entities/assignment-status.entity';
import { Assignment } from '../../entities/assignment.entity';
import { SubmissionType } from '../../entities/submission-type.entity';
import { Submission } from '../../entities/submission.entity';
import { AssignmentService } from '../assignment/assignment.service';
import { FeedbackGradeService } from '../feedback/feedback-grade.service';
import { FeedbackKnowledgePointService } from '../feedback/feedback-knowledge-point.service';
import { KnowledgePointService } from '../knowledge-point/knowledge-point.service';

@Injectable()
export class SubmissionService {
  private readonly logger = new Logger(SubmissionService.name);

  constructor(
    @InjectRepository(Submission)
    private readonly submissionRepository: Repository<Submission>,
    private readonly languageContext: LanguageContext,
    private readonly userContext: UserContext,
    private readonly assignmentService: AssignmentService,
    private readonly userLinkService: UserLinkService,
    private readonly knowledgePointService: KnowledgePointService,
    private readonly feedbackKnowledgePointService: FeedbackKnowledgePointService,
    private readonly feedbackGradeService: FeedbackGradeService,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async findOne(
    organization: OrganizationDto,
    id: number,
  ): Promise<SubmissionDto> {
    const queryBuilder = this.getQueryBuilder();

    // Add where for the class and classTopic
    queryBuilder.andWhere('submission.id = :submissionId', {
      submissionId: id,
    });

    queryBuilder
      .leftJoinAndSelect('submission.submissionType', 'submissionType')
      .leftJoinAndSelect(
        'submissionType.submissionTypeUsageType',
        'submissionTypeUsageType',
      )
      .leftJoinAndSelect('submission.assignment', 'assignment')
      .leftJoinAndSelect('submission.student', 'student')
      .leftJoinAndSelect('assignment.classTopic', 'classTopic')
      .leftJoinAndSelect('classTopic.coach', 'classTopicCoach')
      .leftJoinAndSelect('classTopic.class', 'class')
      .leftJoinAndSelect('class.coach', 'classCoach')
      .leftJoinAndMapOne(
        'assignment.assignmentStatus',
        AssignmentStatus,
        'assignmentStatus',
        'assignmentStatus.assignment = submission.assignment',
      )
      .leftJoinAndMapOne(
        'assignmentStatus.latestFeedback',
        Submission,
        'latestFeedback',
        'latestFeedback.id = assignmentStatus.latestFeedbackId',
      )
      .leftJoinAndSelect(
        'latestFeedback.submissionType',
        'latestFeedbackSubmissionType',
      )
      .leftJoinAndSelect(
        'latestFeedbackSubmissionType.submissionTypeUsageType',
        'latestFeedbackSubmissionTypeUsageType',
      );

    queryBuilder.limit(1);

    const {
      entities: [submission],
    } = await queryBuilder.getRawAndEntities();

    if (!submission) {
      throw new NotFoundException(`Submission with ID "${id}" not found`);
    }

    const feedbackKnowledgePoints =
      await this.feedbackKnowledgePointService.findAllBySubmission(
        submission.id,
      );

    const feedbackGrades = await this.feedbackGradeService.findAllBySubmission(
      submission.id,
    );

    return plainToInstance(
      SubmissionDto,
      {
        ...submission,
        feedbackKnowledgePoints: plainToInstance(
          FeedbackKnowledgePointDto,
          feedbackKnowledgePoints,
          {
            excludeExtraneousValues: true,
          },
        ),
        feedbackGrades: plainToInstance(FeedbackGradeDto, feedbackGrades, {
          excludeExtraneousValues: true,
        }),
      },
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async findSubmissionsWithoutFeedback(): Promise<SubmissionDto[]> {
    const queryBuilder =
      this.submissionRepository.createQueryBuilder('submission');

    queryBuilder
      .leftJoinAndSelect('submission.submissionType', 'submissionType')
      .leftJoinAndSelect(
        'submissionType.submissionTypeUsageType',
        'submissionTypeUsageType',
      )
      .leftJoinAndSelect('submission.assignment', 'assignment')
      .leftJoinAndMapOne(
        'assignment.assignmentStatus',
        AssignmentStatus,
        'assignmentStatus',
        'assignmentStatus.assignment = submission.assignment',
      )
      .leftJoinAndMapOne(
        'assignmentStatus.latestFeedback',
        Submission,
        'latestFeedback',
        'latestFeedback.id = assignmentStatus.latestFeedbackId',
      )
      .leftJoinAndSelect(
        'latestFeedback.submissionType',
        'latestFeedbackSubmissionType',
      )
      .leftJoinAndSelect(
        'latestFeedbackSubmissionType.submissionTypeUsageType',
        'latestFeedbackSubmissionTypeUsageType',
      )
      .where(
        'submissionTypeUsageType.id = :draftType AND submission.closed = true',
        {
          draftType: SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
        },
      )
      .andWhere(
        '(latestFeedback.id IS NULL OR latestFeedbackSubmissionType.round < submissionType.round)',
      )
      .orderBy('submission.createdAt', 'DESC');

    const { entities } = await queryBuilder.getRawAndEntities();

    return plainToInstance(SubmissionDto, entities, {
      excludeExtraneousValues: true,
    });
  }

  async findAllRecentlyPublished(
    organization: OrganizationDto,
    userId: number,
    take: number = 5,
  ): Promise<SubmissionDto[]> {
    const submission = await this.submissionRepository.find({
      where: {
        student: { id: userId },
        published: true,
        submissionType: {
          submissionTypeUsageType: { id: SUBMISSION_TYPE_USAGE_TYPE.DRAFT },
        },
        assignment: {
          assignmentStatus: {
            assignmentOverallStatusType: {
              id: ASSIGNMENT_OVERALL_STATUS_TYPE.PUBLISHED,
            },
          },
        },
        closed: true,
        organization: { id: organization.id },
      },
      relations: [
        'assignment',
        'assignment.assignmentStatus',
        'assignment.assignmentStatus.submissionStatusType',
        'assignment.assignmentStatus.assignmentOverallStatusType',
      ],
      order: {
        publishedAt: 'DESC',
      },
      take,
    });

    return plainToInstance(SubmissionDto, submission, {
      excludeExtraneousValues: true,
    });
  }

  async findAllRecentlyCompleted(
    organization: OrganizationDto,
    userId: number,
    take: number = 5,
  ): Promise<SubmissionDto[]> {
    const submission = await this.submissionRepository.find({
      where: {
        student: { id: userId },
        submissionType: {
          submissionTypeUsageType: { id: SUBMISSION_TYPE_USAGE_TYPE.DRAFT },
        },
        assignment: {
          assignmentStatus: {
            submissionStatusType: {
              id: SUBMISSION_STATUS_TYPE.SUBMITTED,
            },
          },
        },
        closed: true,
        organization: { id: organization.id },
      },
      relations: [
        'assignment',
        'assignment.assignmentStatus',
        'assignment.assignmentStatus.submissionStatusType',
        'assignment.assignmentStatus.assignmentOverallStatusType',
      ],
      order: {
        updatedAt: 'DESC',
      },
      take,
    });

    return plainToInstance(SubmissionDto, submission, {
      excludeExtraneousValues: true,
    });
  }

  async findAllRecentFeedback(
    organization: OrganizationDto,
    userId: number,
    take: number = 5,
  ): Promise<SubmissionDto[]> {
    const submission = await this.submissionRepository.find({
      where: {
        student: { id: userId },
        submissionType: {
          submissionTypeUsageType: { id: SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK },
        },
        assignment: {
          assignmentStatus: {
            submissionStatusType: {
              id: SUBMISSION_STATUS_TYPE.FEEDBACK_RECEIVED,
            },
          },
        },
        closed: true,
        organization: { id: organization.id },
      },
      relations: [
        'assignment',
        'assignment.assignmentStatus',
        'assignment.assignmentStatus.submissionStatusType',
        'assignment.assignmentStatus.assignmentOverallStatusType',
      ],
      order: {
        updatedAt: 'DESC',
      },
      take,
    });

    return plainToInstance(SubmissionDto, submission, {
      excludeExtraneousValues: true,
    });
  }

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: SubmissionSearchDto,
  ): Promise<PageDto<SubmissionGlobalDto>> {
    const queryBuilder = this.submissionRepository
      .createQueryBuilder('submission')
      .leftJoinAndSelect('submission.assignment', 'assignment')
      .leftJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect('classTopic.class', 'class')
      .leftJoinAndSelect('submission.student', 'student')
      .leftJoinAndSelect(
        'assignment.assignmentStatus',
        'assignmentStatus',
        'assignmentStatus.assignmentId = assignment.id AND assignmentStatus.userId = student.id',
      )
      .leftJoinAndSelect(
        'assignmentStatus.assignmentOverallStatusType',
        'assignmentOverallStatusType',
      )
      .leftJoinAndSelect('submission.submissionType', 'submissionType')
      .leftJoinAndSelect(
        'submissionType.submissionTypeUsageType',
        'submissionTypeUsageType',
      )
      .leftJoinAndSelect(
        'submission.submissionStatusType',
        'submissionStatusType',
      )
      // Join with coaches following the hierarchy
      .leftJoinAndSelect('classTopic.coach', 'classTopicCoach')
      .leftJoinAndSelect('class.coach', 'classCoach')
      // Join with user_class_coach to check for specific student-class-coach assignments
      .leftJoin(
        'user_class_coach',
        'userClassCoach',
        'userClassCoach.user = student.id AND userClassCoach.class = class.id AND userClassCoach.deletedAt IS NULL',
      )
      .leftJoinAndSelect('userClassCoach.coach', 'studentClassCoach')
      // Join with user_link to check for general student-coach relationships
      .leftJoin(
        'user_link',
        'userLink',
        'userLink.fromId = student.id AND userLink.userLinkTypeId = :userLinkTypeId',
        { userLinkTypeId: USER_LINK_TYPE.STUDENT_COACH },
      )
      .leftJoin('user', 'linkedCoach', 'linkedCoach.id = userLink.toId')
      // Add CASE statement to determine coach name based on priority
      .addSelect(
        `CASE
          WHEN studentClassCoach.firstName IS NOT NULL 
            THEN CONCAT(studentClassCoach.firstName, ' ', studentClassCoach.lastName)
          WHEN classCoach.firstName IS NOT NULL 
            THEN CONCAT(classCoach.firstName, ' ', classCoach.lastName)
          WHEN classTopicCoach.firstName IS NOT NULL 
            THEN CONCAT(classTopicCoach.firstName, ' ', classTopicCoach.lastName)
          WHEN linkedCoach.firstName IS NOT NULL 
            THEN CONCAT(linkedCoach.firstName, ' ', linkedCoach.lastName)
          ELSE NULL
        END`,
        'coachFullName',
      )
      // Base organization filter
      .where('submission.organization = :organizationId', {
        organizationId: organization.id,
      });

    // Get current user info from context
    const userType = Number(this.userContext.getUserTypeId());
    const userId = this.userContext.getID();

    // Add role-based filtering
    if (userType === USER_TYPE.STUDENT) {
      queryBuilder.andWhere('student.id = :userId', { userId });
    } else if (userType === USER_TYPE.COACH) {
      queryBuilder.andWhere(
        `(
          studentClassCoach.id = :userId OR
          (studentClassCoach.id IS NULL AND classCoach.id = :userId) OR
          (studentClassCoach.id IS NULL AND classCoach.id IS NULL AND classTopicCoach.id = :userId) OR
          (studentClassCoach.id IS NULL AND classCoach.id IS NULL AND classTopicCoach.id IS NULL AND linkedCoach.id = :userId)
        )`,
        {
          userId,
          userLinkTypeId: USER_LINK_TYPE.STUDENT_COACH,
        },
      );
    }
    // Admin sees all submissions (no additional filtering needed)
    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        '(assignment.assignmentName ILIKE :search OR assignment.assignmentInstructions ILIKE :search OR assignment.assignmentDescription ILIKE :search OR student.firstName ILIKE :search OR student.middleName ILIKE :search OR student.lastName ILIKE :search)',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    // Filter by submission date range
    if (pageOptionsDto.lastUpdatedFrom) {
      queryBuilder.andWhere('submission.submissionAt >= :lastUpdatedFrom', {
        lastUpdatedFrom: pageOptionsDto.lastUpdatedFrom,
      });
    }

    if (pageOptionsDto.lastUpdatedTo) {
      queryBuilder.andWhere('submission.submissionAt <= :lastUpdatedTo', {
        lastUpdatedTo: pageOptionsDto.lastUpdatedTo,
      });
    }

    // Filter by submission status flags
    if (
      pageOptionsDto.allowedForPublication !== undefined &&
      pageOptionsDto.allowedForPublication !== null
    ) {
      queryBuilder.andWhere(
        'assignment.publishingAllowed = :allowedForPublication',
        {
          allowedForPublication: pageOptionsDto.allowedForPublication,
        },
      );
    }

    if (
      pageOptionsDto.acceptedForPublication !== undefined &&
      pageOptionsDto.acceptedForPublication !== null
    ) {
      if (pageOptionsDto.acceptedForPublication) {
        queryBuilder.andWhere('submission.publishingDenied = false');
      } else {
        queryBuilder.andWhere(
          'submission.publishingDenied = true OR submission.publishingDenied IS NULL',
        );
      }
    }

    if (
      pageOptionsDto.approvedForPublication !== undefined &&
      pageOptionsDto.approvedForPublication !== null
    ) {
      queryBuilder.andWhere(
        'submission.readyToBePublished = :approvedForPublication',
        {
          approvedForPublication: pageOptionsDto.approvedForPublication,
        },
      );
    }

    if (
      pageOptionsDto.published !== undefined &&
      pageOptionsDto.published !== null
    ) {
      queryBuilder.andWhere('submission.published = :published', {
        published: pageOptionsDto.published,
      });
    }

    if (
      pageOptionsDto.completed !== undefined &&
      pageOptionsDto.completed !== null
    ) {
      const completedStatuses = [
        Number(ASSIGNMENT_OVERALL_STATUS_TYPE.COMPLETED),
        Number(ASSIGNMENT_OVERALL_STATUS_TYPE.PUBLISHED),
        Number(ASSIGNMENT_OVERALL_STATUS_TYPE.TO_BE_PUBLISHED),
        Number(ASSIGNMENT_OVERALL_STATUS_TYPE.PLAGIARIZED),
      ];

      queryBuilder.andWhere(
        `assignmentStatus.assignmentOverallStatusTypeId ${
          pageOptionsDto.completed ? 'IN' : 'NOT IN'
        } (:...completedStatuses)`,
        {
          completedStatuses: completedStatuses,
        },
      );
    }

    if (pageOptionsDto.classTopic) {
      queryBuilder.andWhere('classTopic.id IN (:...classTopicIds)', {
        classTopicIds: pageOptionsDto.classTopic,
      });
    }

    if (pageOptionsDto.class) {
      queryBuilder.andWhere('class.id IN (:...classIds)', {
        classIds: pageOptionsDto.class,
      });
    }

    if (pageOptionsDto.classWithProgramCourse) {
      queryBuilder.andWhere('class.id IN (:...classWithProgramCourseIds)', {
        classWithProgramCourseIds: pageOptionsDto.classWithProgramCourse,
      });
    }

    if (pageOptionsDto.student) {
      queryBuilder.andWhere('student.id IN (:...studentIds)', {
        studentIds: pageOptionsDto.student,
      });
    }

    if (pageOptionsDto.submissionUsageType) {
      queryBuilder.andWhere(
        'submissionTypeUsageType.id IN (:...submissionUsageTypeIds)',
        {
          submissionUsageTypeIds: pageOptionsDto.submissionUsageType,
        },
      );
    }

    // Add coach filtering with the hierarchical priority
    if (pageOptionsDto.coach) {
      queryBuilder.andWhere(
        `(
          studentClassCoach.id IN (:...coachIds) OR
          (studentClassCoach.id IS NULL AND classCoach.id IN (:...coachIds)) OR
          (studentClassCoach.id IS NULL AND classCoach.id IS NULL AND classTopicCoach.id IN (:...coachIds)) OR
          (studentClassCoach.id IS NULL AND classCoach.id IS NULL AND classTopicCoach.id IS NULL AND linkedCoach.id IN (:...coachIds))
        )`,
        {
          coachIds: pageOptionsDto.coach,
        },
      );
    }

    queryBuilder
      .orderBy('submission.updatedAt', 'DESC')
      .take(pageOptionsDto.take)
      .skip(pageOptionsDto.skip);

    // const [submissions, itemCount] = await queryBuilder.getManyAndCount();
    const { entities: submissions, raw: rawData } =
      await queryBuilder.getRawAndEntities();

    // Transform the raw results to include the coach name
    const transformedSubmissions = await Promise.all(
      submissions.map(async (submission) => {
        const rawSubmission = rawData.find(
          (raw: any) => raw.submission_id === submission.id,
        );
        return {
          ...submission,
          coachFullName: rawSubmission.coachFullName,
        };
      }),
    );

    const itemCount = await queryBuilder.getCount();

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      SubmissionGlobalDto,
      plainToInstance(SubmissionGlobalDto, transformedSubmissions, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllByAssignment(
    organization: OrganizationDto,
    assignment: AssignmentDto,
    studentId?: number,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _classInstance?: ClassDto,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _classTopic?: ClassTopicDto,
  ): Promise<SubmissionDto[]> {
    const queryBuilder =
      this.submissionRepository.createQueryBuilder('submission');
    const assignmentId = assignment.id;
    const userType = Number(this.userContext.getUserTypeId());
    const userContext = this.userContext.getUser();
    const isCoach = userType === USER_TYPE.COACH;
    const isStudent =
      userType === USER_TYPE.STUDENT ||
      ([USER_TYPE.GUARDIAN, USER_TYPE.PARENT].includes(userType) &&
        userContext.studentId);

    queryBuilder
      .leftJoinAndSelect('submission.submissionType', 'submissionType')
      .leftJoinAndSelect(
        'submissionType.submissionTypeUsageType',
        'submissionTypeUsageType',
      )
      .where('submission.assignmentId = :assignmentId', {
        assignmentId,
      })
      .orderBy('submission.createdAt', 'DESC');

    if (isStudent) {
      // For students, exclude unclosed feedback submissions
      queryBuilder.andWhere(
        '((submissionTypeUsageType.id = :draftType) OR (submissionTypeUsageType.id = :feedbackType AND submission.closed = true))',
        {
          draftType: SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
          feedbackType: SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK,
        },
      );

      // Add studentId
      queryBuilder.andWhere('submission.studentId = :studentId', {
        studentId: this.userContext.getID(true),
      });
    } else if (isCoach) {
      // For coaches, exclude unclosed draft submissions
      queryBuilder.andWhere(
        '((submissionTypeUsageType.id = :feedbackType) OR (submissionTypeUsageType.id = :draftType AND submission.closed = true))',
        {
          draftType: SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
          feedbackType: SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK,
        },
      );

      // Add studentId
      queryBuilder.andWhere('submission.studentId = :studentId', {
        studentId,
      });
    } else if (
      [
        USER_TYPE.ADMINISTRATOR,
        USER_TYPE.SUPER_ADMINISTRATOR,
        USER_TYPE.LETTERLY_ADMINISTRATOR,
        USER_TYPE.MASTER_COACH,
        USER_TYPE.TEACHER,
      ].includes(userType)
    ) {
      // For admins, show all submissions including in-progress drafts
      queryBuilder.andWhere(
        '(submissionTypeUsageType.id = :feedbackType OR submissionTypeUsageType.id = :draftType)',
        {
          draftType: SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
          feedbackType: SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK,
        },
      );

      // Add studentId if provided (admins can view any student's submissions)
      if (studentId) {
        queryBuilder.andWhere('submission.studentId = :studentId', {
          studentId,
        });
      }
    }

    const { entities: submissions } = await queryBuilder.getRawAndEntities();

    const entities = await Promise.all(
      submissions.map(async (entity) => {
        let feedbackKnowledgePoints = [];

        if (isStudent && entity.internalNotes) {
          entity.internalNotes = null;
        }

        feedbackKnowledgePoints =
          await this.feedbackKnowledgePointService.findAllBySubmission(
            entity.id,
          );

        const feedbackGrades =
          await this.feedbackGradeService.findAllBySubmission(entity.id);

        const documentLinkIdType =
          Number(entity.submissionType.submissionTypeUsageType.id) ===
          SUBMISSION_TYPE_USAGE_TYPE.DRAFT
            ? DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT
            : DOCUMENT_LINK_ID_TYPE.SUBMISSION_FEEDBACK;

        const documents = await this.documentService.getDocumentsForSubmission(
          organization,
          entity.id,
          documentLinkIdType,
        );

        return {
          documents,
          ...entity,
          feedbackKnowledgePoints: plainToInstance(
            FeedbackKnowledgePointDto,
            feedbackKnowledgePoints,
            {
              excludeExtraneousValues: true,
            },
          ),
          feedbackGrades: plainToInstance(FeedbackGradeDto, feedbackGrades, {
            excludeExtraneousValues: true,
          }),
        };
      }),
    );

    return plainToInstance(SubmissionDto, entities, {
      excludeExtraneousValues: true,
    });
  }

  async create(
    organization: OrganizationDto,
    assignment: AssignmentDto,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _classInstance?: ClassDto,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _classTopic?: ClassTopicDto,
    studentId?: number,
  ): Promise<SubmissionDto> {
    const userType = Number(this.userContext.getUserTypeId());
    const isStudent = userType === USER_TYPE.STUDENT;
    const isCoach = userType === USER_TYPE.COACH;

    if (!isStudent && !isCoach) {
      throw new ForbiddenException(
        'User is not authorized to create a submission',
      );
    }

    const currentRound =
      SubmissionService.getCurrentRoundFromAssignment(assignment);
    const feedbackCurrentRound = Math.max(currentRound, 1);
    const canCreateSubmission = this.canCreateSubmission(assignment);

    if (!canCreateSubmission) {
      throw new ForbiddenException(
        'User is not authorized to create a submission',
      );
    }

    const submissionType = isStudent
      ? SUBMISSION_TYPE[`DRAFT_${currentRound + 1}`]
      : SUBMISSION_TYPE[`FEEDBACK_${feedbackCurrentRound}`];

    const resolvedStudentId = isStudent
      ? this.userContext.getID()
      : assignment.assignmentStatus?.latestSubmission?.student?.id || studentId;

    if (!resolvedStudentId) {
      throw new ForbiddenException(
        'Student ID is required to create a submission',
      );
    }

    const queryRunner =
      this.submissionRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();

    try {
      await queryRunner.startTransaction();

      // Create the submission
      const submissionEntity = queryRunner.manager.create(Submission, {
        organization: { id: organization.id },
        assignment: { id: assignment.id },
        submissionType: { id: submissionType },
        student: { id: resolvedStudentId },
        submissionStatusType: { id: SUBMISSION_STATUS_TYPE.WORKING },
        submissionAt: new Date(),
      });

      await queryRunner.manager.save(submissionEntity);

      // If coach is creating feedback, create empty KPs
      if (isCoach) {
        const knowledgePoints =
          await this.knowledgePointService.getKnowledgePoints(
            assignment.id,
            assignment.classTopic.id,
            _classInstance?.id,
            organization.id,
          );

        const kpData = knowledgePoints.reduce((acc, group) => {
          group.knowledgePoints.forEach((kp) => {
            acc.push({
              assignment: assignment.id,
              knowledgePoint: kp.id,
              submission: submissionEntity.id,
              feedbackKnowledgePointSource:
                FEEDBACK_KNOWLEDGE_POINT_SOURCE.COACH,
              feedback: '',
              sequenceOfText: '',
              paragraphNumber: 0,
              grade: 0,
            });
          });
          return acc;
        }, []);

        await this.feedbackKnowledgePointService.upsertMany(
          queryRunner,
          assignment,
          plainToInstance(SubmissionDto, submissionEntity, {
            excludeExtraneousValues: true,
          }),
          kpData,
          FEEDBACK_KNOWLEDGE_POINT_SOURCE.COACH,
        );
      }

      // Update main assignment fields
      await queryRunner.manager.update(Assignment, assignment.id, {
        lastSave: new Date(),
      });

      const updateData = isStudent
        ? { latestSubmission: { id: submissionEntity.id } }
        : { latestFeedback: { id: submissionEntity.id } };

      // Create or update assignment status
      if (assignment.assignmentStatus) {
        // Update existing assignment status
        await queryRunner.manager.update(
          AssignmentStatus,
          assignment.assignmentStatus.id,
          {
            ...(!isCoach && {
              submissionStatusType: { id: SUBMISSION_STATUS_TYPE.WORKING },
            }),
            ...updateData,
            ...(isCoach && {
              assignmentOverallStatusType:
                ASSIGNMENT_OVERALL_STATUS_TYPE[`DRAFT_${currentRound}`],
            }),
          },
        );

        if (isCoach && assignment?.assignmentStatus?.latestSubmission) {
          await queryRunner.manager.update(
            Submission,
            assignment.assignmentStatus.latestSubmission.id,
            {
              processing: false,
              processingStartedAt: null,
              processingAttempts: 99,
            },
          );
        }
      } else {
        // Create new assignment status if it doesn't exist
        // Defensive programming: handles edge cases like new assignments created after enrollment
        const newAssignmentStatus = queryRunner.manager.create(
          AssignmentStatus,
          {
            user: { id: this.userContext.getID() },
            assignment: { id: assignment.id },
            submissionStatusType: { id: SUBMISSION_STATUS_TYPE.WORKING },
            assignmentOverallStatusType: {
              id: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED,
            },
            ...updateData,
          },
        );
        await queryRunner.manager.save(AssignmentStatus, newAssignmentStatus);
      }

      await queryRunner.commitTransaction();

      // Reload submission with full relations after transaction commit
      const createdSubmission = await this.submissionRepository.findOne({
        where: { id: submissionEntity.id },
        relations: [
          'submissionType',
          'submissionType.submissionTypeUsageType',
          'assignment',
          'student',
        ],
      });

      if (!createdSubmission) {
        throw new NotFoundException(
          `Submission with ID "${submissionEntity.id}" not found after creation`,
        );
      }

      return plainToInstance(SubmissionDto, createdSubmission, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async update(
    organization: OrganizationDto,
    user: UserDto,
    assignment: AssignmentDto,
    updateSubmissionDto: UpdateSubmissionDto,
    classTopic?: ClassTopicDto,
    files?: Express.Multer.File[],
  ): Promise<SubmissionDto> {
    const userType = Number(this.userContext.getUserTypeId());
    const isStudent = userType === USER_TYPE.STUDENT;
    const isCoach = userType === USER_TYPE.COACH;

    if (!isStudent && !isCoach) {
      throw new ForbiddenException(
        'User is not authorized to update a submission',
      );
    }

    const canUpdateSubmission = await this.canUpdateSubmission(
      assignment,
      classTopic,
    );

    if (!canUpdateSubmission) {
      throw new ForbiddenException(
        'User is not authorized to update this submission',
      );
    }

    const submissionEntity = isStudent
      ? assignment.assignmentStatus?.latestSubmission
      : assignment.assignmentStatus?.latestFeedback;

    if (!submissionEntity) {
      throw new NotFoundException(`Related submission not found`);
    }

    const queryRunner =
      this.submissionRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    let kp = [];
    let grades = [];

    try {
      // Add files if any
      if (files && files.length > 0) {
        await this.uploadSubmissionFiles(
          organization,
          submissionEntity,
          files,
          isStudent,
          false,
          queryRunner,
        );
      }

      // Remove files if any and the submission is not closed
      if (
        updateSubmissionDto.filesToRemove &&
        updateSubmissionDto.filesToRemove.length > 0 &&
        !submissionEntity.closed
      ) {
        // Get all documents associated with the open submission of user type (draft or feedback)
        const submissionDocuments =
          await this.documentService.getDocumentsForSubmission(
            organization,
            submissionEntity.id,
            isStudent
              ? DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT
              : DOCUMENT_LINK_ID_TYPE.SUBMISSION_FEEDBACK,
          );

        // Filter out the documents that are not in the filesToRemove array. This is to ensure that we are only deleting the files that are related to the submission
        const documentsToRemoveIds = submissionDocuments
          .filter((doc) => updateSubmissionDto.filesToRemove.includes(doc.id))
          .map((doc) => doc.id);

        await Promise.all(
          documentsToRemoveIds.map(async (documentId) => {
            const canRemove = await this.documentService.canBeRemoved(
              submissionEntity.id,
              isStudent
                ? DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT
                : DOCUMENT_LINK_ID_TYPE.SUBMISSION_FEEDBACK,
              documentId,
            );

            if (canRemove) {
              await this.documentService.removeDocument(
                Number(documentId),
                queryRunner,
              );
            }
          }),
        );

        delete updateSubmissionDto.filesToRemove;
      }

      // Add feedback grades
      if (updateSubmissionDto.feedbackGrades) {
        grades = await this.feedbackGradeService.upsertMany(
          queryRunner,
          organization,
          submissionEntity,
          updateSubmissionDto.feedbackGrades,
        );

        delete updateSubmissionDto.feedbackGrades;
      }

      // Add knowledge points
      if (updateSubmissionDto.knowledgePoints) {
        kp = await this.feedbackKnowledgePointService.upsertMany(
          queryRunner,
          assignment,
          submissionEntity,
          updateSubmissionDto.knowledgePoints,
        );

        delete updateSubmissionDto.knowledgePoints;
      }

      // Exclude relationship properties that shouldn't be directly updated
      const { ...updateData } = updateSubmissionDto;

      await queryRunner.manager.update(
        Submission,
        submissionEntity.id,
        updateData as any,
      );

      await queryRunner.commitTransaction();

      // Get latest list of documents used to update them in the submission popup
      const updatedSubmissionDocuments =
        await this.documentService.getDocumentsForSubmission(
          organization,
          submissionEntity.id,
          isStudent
            ? DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT
            : DOCUMENT_LINK_ID_TYPE.SUBMISSION_FEEDBACK,
        );

      const updatedSubmissionType = await queryRunner.manager.findOne(
        SubmissionType,
        {
          where: { id: submissionEntity.submissionType.id },
          relations: ['submissionTypeUsageType'],
        },
      );

      return plainToInstance(
        SubmissionDto,
        {
          ...submissionEntity,
          ...updateSubmissionDto,
          submissionType: plainToInstance(
            SubmissionTypeDto,
            updatedSubmissionType,
            {
              excludeExtraneousValues: true,
            },
          ),
          documents: updatedSubmissionDocuments,
          feedbackGrades: plainToInstance(FeedbackGradeDto, grades, {
            excludeExtraneousValues: true,
          }),
          feedbackKnowledgePoints: plainToInstance(
            FeedbackKnowledgePointDto,
            kp,
            {
              excludeExtraneousValues: true,
            },
          ),
        },
        {
          excludeExtraneousValues: true,
        },
      );
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async submit(
    organization: OrganizationDto,
    user: UserDto,
    assignment: AssignmentDto,
    submitSubmissionDto: SubmitSubmissionDto,
    classTopic?: ClassTopicDto,
    files?: Express.Multer.File[],
  ): Promise<SubmissionDto> {
    const userType = Number(this.userContext.getUserTypeId());
    const isStudent = userType === USER_TYPE.STUDENT;
    const isCoach = userType === USER_TYPE.COACH;

    if (!isStudent && !isCoach) {
      throw new ForbiddenException(
        'User is not authorized to update a submission',
      );
    }

    const canUpdateSubmission = await this.canUpdateSubmission(
      assignment,
      classTopic,
    );

    // If user can update submission then can submit as well
    if (!canUpdateSubmission) {
      throw new ForbiddenException(
        'User is not authorized to submit this submission',
      );
    }

    // Debug logging to understand the assignment structure
    console.log('🔍 DEBUG - Assignment in submit method:', {
      id: assignment.id,
      assignmentType: assignment.assignmentType?.id,
      assignmentStatus: assignment.assignmentStatus,
      latestSubmission: assignment.assignmentStatus?.latestSubmission?.id,
      latestFeedback: assignment.assignmentStatus?.latestFeedback?.id,
      isStudent,
      submitData: {
        feedbackComplete: submitSubmissionDto.feedbackComplete,
        plagiarized: submitSubmissionDto.plagiarized,
        readyToBePublished: submitSubmissionDto.readyToBePublished,
      },
    });

    // For all assignment types, coaches work with the latest feedback
    // Students always work with their latest submission
    let submissionEntity;

    if (isStudent) {
      // Students always work with their latest submission
      submissionEntity = assignment.assignmentStatus?.latestSubmission;
    } else {
      // For coaches, we need to determine which submission to work with
      // For recording assignments, coaches should work with the latest DRAFT submission
      // to create feedback for the current round
      if (Number(assignment.assignmentType.id) === ASSIGNMENT_TYPE.RECORDING) {
        // For recording assignments, coaches work with the latest DRAFT submission
        submissionEntity = assignment.assignmentStatus?.latestSubmission;
      } else {
        // For other assignment types, use the existing logic
        submissionEntity =
          assignment.assignmentStatus?.latestFeedback ||
          assignment.assignmentStatus?.latestSubmission;
      }

      if (!submissionEntity) {
        throw new NotFoundException(
          `No student submission found for this assignment. Student must submit work before coach can provide feedback.`,
        );
      }
    }

    if (!submissionEntity) {
      throw new NotFoundException(`Related submission not found`);
    }

    const submissionRound = submissionEntity.submissionType.round;
    const feedbackDueDate = new Date(
      Date.now() + assignment.turnAroundTime * 60 * 60 * 1000,
    );

    const queryRunner =
      this.submissionRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Debug logging to understand why the logic might not be triggered
      console.log('🔍 DEBUG - Recording assignment check:', {
        assignmentTypeId: assignment.assignmentType?.id,
        isRecording:
          Number(assignment.assignmentType.id) === ASSIGNMENT_TYPE.RECORDING,
        isCoach,
        hasLatestFeedback: !!assignment.assignmentStatus?.latestFeedback,
        latestFeedbackId: assignment.assignmentStatus?.latestFeedback?.id,
      });

      // For recording assignments, coaches need to work with a FEEDBACK_N submission
      // Check if a FEEDBACK submission exists for the current round
      console.log(
        '🔍 DEBUG: Checking recording assignment FEEDBACK creation:',
        {
          assignmentTypeId: assignment.assignmentType.id,
          isRecording:
            Number(assignment.assignmentType.id) === ASSIGNMENT_TYPE.RECORDING,
          isCoach,
          currentRound: submissionEntity.submissionType.round,
        },
      );

      if (
        Number(assignment.assignmentType.id) === ASSIGNMENT_TYPE.RECORDING &&
        isCoach
      ) {
        const currentRound = submissionEntity.submissionType.round;
        const feedbackSubmissionType =
          SUBMISSION_TYPE[`FEEDBACK_${currentRound}`];

        // Check if a FEEDBACK submission already exists for this round
        const existingFeedback = await queryRunner.manager.findOne(Submission, {
          where: {
            assignment: { id: assignment.id },
            student: { id: submissionEntity.student.id },
            submissionType: { id: feedbackSubmissionType },
          },
        });

        if (!existingFeedback) {
          console.log(
            '🎥 Creating FEEDBACK_N submission for recording assignment:',
            {
              assignmentId: assignment.id,
              assignmentType: assignment.assignmentType.id,
              currentRound: currentRound,
              studentId: submissionEntity.student.id,
              feedbackSubmissionType,
            },
          );

          console.log('🔍 DEBUG: FEEDBACK submission creation details:', {
            organizationId: organization.id,
            assignmentId: assignment.id,
            studentId: submissionEntity.student.id,
            submissionTypeId: feedbackSubmissionType,
            submissionStatusTypeId: SUBMISSION_STATUS_TYPE.WORKING,
          });

          const feedbackSubmission = await queryRunner.manager.save(
            queryRunner.manager.create(Submission, {
              organization: { id: organization.id },
              assignment: { id: assignment.id },
              student: { id: submissionEntity.student.id },
              submissionType: { id: feedbackSubmissionType },
              submissionStatusType: { id: SUBMISSION_STATUS_TYPE.WORKING },
              internalNotes: submitSubmissionDto?.internalNotes || null,
              feedbackText: submitSubmissionDto?.feedbackText || null,
              submissionAt: new Date(),
              feedbackDue: new Date(
                Date.now() + assignment.turnAroundTime * 60 * 60 * 1000,
              ),
            }),
          );

          console.log('🎥 Created FEEDBACK submission:', {
            feedbackId: feedbackSubmission.id,
            submissionType: feedbackSubmissionType,
            round: currentRound,
          });

          console.log('🔍 DEBUG: FEEDBACK submission successfully created:', {
            id: feedbackSubmission.id,
            submissionTypeId: feedbackSubmission.submissionType.id,
            round: currentRound,
            studentId: feedbackSubmission.student.id,
            assignmentId: feedbackSubmission.assignment.id,
          });

          // Update assignment status to point to the new feedback submission
          await queryRunner.manager.update(
            AssignmentStatus,
            assignment.assignmentStatus.id,
            {
              latestFeedback: { id: feedbackSubmission.id },
            },
          );

          console.log(
            '🎥 Updated assignment status with latestFeedback:',
            feedbackSubmission.id,
          );

          submissionEntity = feedbackSubmission;
        } else {
          console.log('🎥 Using existing FEEDBACK submission:', {
            feedbackId: existingFeedback.id,
            submissionType: feedbackSubmissionType,
            round: currentRound,
          });

          submissionEntity = existingFeedback;
        }
      }

      let kp = [];
      let grades = [];
      let uploadedDocuments = [];
      let assignmentOverallStatusType = null;
      let overallSubmissionStatusType = null;

      let submissionUpdateData = {
        submissionAt: new Date(),
        submissionStatusType: {
          id: SUBMISSION_STATUS_TYPE.SUBMITTED,
        },
        feedbackDue: feedbackDueDate,
        closed: true,
      } as Partial<Submission>;

      if (submitSubmissionDto.feedbackComplete) {
        console.log('🎯 Explicit feedbackComplete=true submitted:', {
          assignmentType: assignment.assignmentType.id,
          isVideo:
            Number(assignment.assignmentType.id) === ASSIGNMENT_TYPE.RECORDING,
          isCoach,
          submissionRound,
          maxRounds: assignment.maxRounds,
        });

        submissionUpdateData = {
          ...submissionUpdateData,
          feedbackComplete: submitSubmissionDto?.feedbackComplete,
        };
        assignmentOverallStatusType = ASSIGNMENT_OVERALL_STATUS_TYPE.COMPLETED;
        overallSubmissionStatusType = SUBMISSION_STATUS_TYPE.COMPLETE;
      }

      if (submitSubmissionDto.readyToBePublished) {
        submissionUpdateData = {
          ...submissionUpdateData,
          readyToBePublished: submitSubmissionDto?.readyToBePublished,
          readyToBePublishedAt: submitSubmissionDto?.readyToBePublishedAt,
        };

        assignmentOverallStatusType =
          ASSIGNMENT_OVERALL_STATUS_TYPE.TO_BE_PUBLISHED;
        overallSubmissionStatusType = SUBMISSION_STATUS_TYPE.FEEDBACK_RECEIVED;
      }

      if (submitSubmissionDto.plagiarized) {
        submissionUpdateData = {
          ...submissionUpdateData,
          plagiarized: submitSubmissionDto?.plagiarized,
          plagiarizedDate: submitSubmissionDto?.plagiarizedDate,
        };

        assignmentOverallStatusType =
          ASSIGNMENT_OVERALL_STATUS_TYPE.PLAGIARIZED;
        overallSubmissionStatusType = SUBMISSION_STATUS_TYPE.COMPLETE;
      }

      if (
        !submitSubmissionDto.plagiarized &&
        !submitSubmissionDto.readyToBePublished &&
        !submitSubmissionDto.feedbackComplete
      ) {
        // If the assignment is a worksheet or recording and the coach has completed the feedback, then the assignment overall status is completed
        if (
          (Number(assignment.assignmentType.id) === ASSIGNMENT_TYPE.WORKSHEET ||
            Number(assignment.assignmentType.id) ===
              ASSIGNMENT_TYPE.RECORDING) &&
          isCoach &&
          submissionRound >= assignment.maxRounds
        ) {
          console.log('🎯 Final round completion triggered:', {
            assignmentType: assignment.assignmentType.id,
            isRecording:
              Number(assignment.assignmentType.id) ===
              ASSIGNMENT_TYPE.RECORDING,
            isCoach,
            submissionRound,
            maxRounds: assignment.maxRounds,
            isFinalRound: submissionRound >= assignment.maxRounds,
          });

          // For final round, automatically set feedbackComplete to true
          submissionUpdateData = {
            ...submissionUpdateData,
            feedbackComplete: true, // Always complete for final round
          };
          assignmentOverallStatusType =
            ASSIGNMENT_OVERALL_STATUS_TYPE.COMPLETED;
          overallSubmissionStatusType = SUBMISSION_STATUS_TYPE.COMPLETE;
        } else {
          console.log('🎯 Regular status assignment:', {
            assignmentType: assignment.assignmentType.id,
            isRecording:
              Number(assignment.assignmentType.id) ===
              ASSIGNMENT_TYPE.RECORDING,
            isCoach,
            submissionRound,
            maxRounds: assignment.maxRounds,
            isStudent,
            willSetStatus: isStudent
              ? `DRAFT_${submissionRound}`
              : `FEEDBACK_${submissionRound}`,
          });

          assignmentOverallStatusType = isStudent
            ? ASSIGNMENT_OVERALL_STATUS_TYPE[`DRAFT_${submissionRound}`]
            : ASSIGNMENT_OVERALL_STATUS_TYPE[`FEEDBACK_${submissionRound}`];
          overallSubmissionStatusType = isStudent
            ? SUBMISSION_STATUS_TYPE.SUBMITTED
            : SUBMISSION_STATUS_TYPE.FEEDBACK_RECEIVED;
        }
      }

      if (submitSubmissionDto.autosaveContent) {
        submissionUpdateData = {
          ...submissionUpdateData,
          autosaveContent: submitSubmissionDto.autosaveContent,
        };
      }

      // Persist coach written feedback and internal notes when provided
      if (submitSubmissionDto.internalNotes !== undefined) {
        submissionUpdateData = {
          ...submissionUpdateData,
          internalNotes: submitSubmissionDto.internalNotes,
        } as Partial<Submission>;
      }

      if (submitSubmissionDto.feedbackText !== undefined) {
        submissionUpdateData = {
          ...submissionUpdateData,
          feedbackText: submitSubmissionDto.feedbackText,
        } as Partial<Submission>;
      }

      // Save the updated submission
      await queryRunner.manager.update(
        Submission,
        submissionEntity.id,
        submissionUpdateData,
      );

      // Remove files if any
      if (
        submitSubmissionDto.filesToRemove &&
        submitSubmissionDto.filesToRemove.length > 0
      ) {
        // Get all documents associated with the open submission of user type (draft or feedback)
        const submissionDocuments =
          await this.documentService.getDocumentsForSubmission(
            organization,
            submissionEntity.id,
            isStudent
              ? DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT
              : DOCUMENT_LINK_ID_TYPE.SUBMISSION_FEEDBACK,
          );

        // Filter out the documents that are not in the filesToRemove array. This is to ensure that we are only deleting the files that are related to the submission
        const documentsToRemoveIds = submissionDocuments
          .filter((doc) => submitSubmissionDto.filesToRemove.includes(doc.id))
          .map((doc) => doc.id);

        await Promise.all(
          documentsToRemoveIds.map(async (documentId) => {
            const canRemove = await this.documentService.canBeRemoved(
              submissionEntity.id,
              isStudent
                ? DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT
                : DOCUMENT_LINK_ID_TYPE.SUBMISSION_FEEDBACK,
              documentId,
            );

            if (canRemove) {
              await this.documentService.removeDocument(
                Number(documentId),
                queryRunner,
              );
            }
          }),
        );
        delete submitSubmissionDto.filesToRemove;
      }

      // Add feedback grades
      if (submitSubmissionDto.feedbackGrades) {
        grades = await this.feedbackGradeService.upsertMany(
          queryRunner,
          organization,
          submissionEntity,
          submitSubmissionDto.feedbackGrades,
        );

        delete submitSubmissionDto.feedbackGrades;
      }

      // Add knowledge points
      if (submitSubmissionDto.knowledgePoints) {
        kp = await this.feedbackKnowledgePointService.upsertMany(
          queryRunner,
          assignment,
          submissionEntity,
          submitSubmissionDto.knowledgePoints,
        );

        delete submitSubmissionDto.knowledgePoints;
      }

      const updateData = isStudent
        ? { latestSubmission: submissionEntity.id }
        : { latestFeedback: submissionEntity.id, feedbackComplete: true };

      await this.assignmentService.update(
        assignment,
        {
          lastSave: new Date(),
          assignmentOverallStatusType,
          overallSubmissionStatusType,
          ...updateData,
        },
        queryRunner,
      );

      // Add files if any
      if (files && files.length > 0) {
        uploadedDocuments = await this.uploadSubmissionFiles(
          organization,
          submissionEntity,
          files,
          isStudent,
          true,
          queryRunner,
        );
      }

      await queryRunner.commitTransaction();

      // Reload submission with full relations after transaction commit
      const updatedSubmission = await this.submissionRepository.findOne({
        where: { id: submissionEntity.id },
        relations: [
          'submissionType',
          'submissionType.submissionTypeUsageType',
          'assignment',
          'student',
        ],
      });

      if (!updatedSubmission) {
        throw new NotFoundException(
          `Submission with ID "${submissionEntity.id}" not found after update`,
        );
      }

      // Emit event for the latest submission update for statistics purposes
      if (isStudent) {
        this.eventEmitter.emit(
          'assignment-status.latest-submission',
          assignment.assignmentStatus,
        );
      }

      // Emit event for the latest feedback update for statistics purposes
      if (isCoach) {
        this.eventEmitter.emit(
          'assignment-status.latest-feedback',
          assignment.assignmentStatus,
        );
      }

      // Successfully submitted submission event
      this.eventEmitter.emit('submission.submitted', {
        submissionId: submissionEntity.id,
        organizationId: organization.id,
      });

      return plainToInstance(
        SubmissionDto,
        {
          ...updatedSubmission,
          ...submitSubmissionDto,
          documents: uploadedDocuments,
          feedbackGrades: plainToInstance(FeedbackGradeDto, grades, {
            excludeExtraneousValues: true,
          }),
          feedbackKnowledgePoints: plainToInstance(
            FeedbackKnowledgePointDto,
            kp,
            {
              excludeExtraneousValues: true,
            },
          ),
        },
        {
          excludeExtraneousValues: true,
        },
      );
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  private async uploadSubmissionFiles(
    organization: OrganizationDto,
    submissionEntity: SubmissionDto,
    files: Express.Multer.File[],
    isStudent: boolean,
    isSubmit: boolean,
    queryRunner?: QueryRunner,
  ): Promise<DocumentDto[]> {
    const currentUserAccessPermissionId = DOCUMENT_ACCESS_PERMISSION.STUDENT;

    const uploadedDocuments = await Promise.all(
      files.map(async (file, index) => {
        return await this.documentService.uploadInternalFile(
          organization,
          file,
          {
            file: file,
            title: file.originalname,
            published: true,
            documentAccessPermissionId: currentUserAccessPermissionId,
            order: index,
          },
          currentUserAccessPermissionId,
          isStudent
            ? DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT
            : DOCUMENT_LINK_ID_TYPE.SUBMISSION_FEEDBACK,
          submissionEntity.id,
          null,
          queryRunner,
        );
      }),
    );

    return plainToInstance(DocumentDto, uploadedDocuments, {
      excludeExtraneousValues: true,
    });
  }

  getQueryBuilder(): SelectQueryBuilder<Submission> {
    const queryBuilder =
      this.submissionRepository.createQueryBuilder('submission');

    return queryBuilder;
  }

  private async canUpdateSubmission(
    assignment: AssignmentDto,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _classTopic?: ClassTopicDto,
  ): Promise<boolean> {
    const userType = Number(this.userContext.getUserTypeId());
    const isCoach = userType === USER_TYPE.COACH;
    const isStudent = userType === USER_TYPE.STUDENT;
    const userId = this.userContext.getID();

    if (isCoach) {
      const { latestFeedback, latestSubmission } = assignment.assignmentStatus;

      if (!latestFeedback && !latestSubmission) {
        return false;
      }

      const studentId =
        latestSubmission?.student?.id || latestFeedback?.student?.id;
      const effectiveCoachId = await this.userLinkService.getEffectiveCoachId(
        studentId,
        assignment.id,
      );

      return effectiveCoachId === userId;
    }

    if (isStudent) {
      const { latestSubmission } = assignment.assignmentStatus;

      if (!latestSubmission) {
        return false; // Student cannot update if there is no latest submission
      }

      if (latestSubmission.closed) {
        return false; // Student cannot update if the latest submission is closed
      }

      return true; // Student can update if the latest submission is not closed
    }

    return false; // Default to false for any other user type
  }

  private canCreateSubmission(assignment: AssignmentDto): boolean {
    // Handle null assignmentStatus
    // Defensive programming: handles edge cases like new assignments created after enrollment
    if (!assignment.assignmentStatus) {
      // For students, allow creation if assignment is active (will create assignmentStatus)
      const userType = Number(this.userContext.getUserTypeId());
      const isStudent = userType === USER_TYPE.STUDENT;
      return isStudent && assignment.active;
    }

    const { latestSubmission, latestFeedback } = assignment.assignmentStatus;
    const userType = Number(this.userContext.getUserTypeId());
    const isStudent = userType === USER_TYPE.STUDENT;
    const isCoach = userType === USER_TYPE.COACH;

    // Early return for inactive assignments
    if (!assignment.active) {
      return false;
    }

    // Coach logic
    if (isCoach) {
      if (!latestSubmission) {
        return false;
      }

      if (!latestFeedback) {
        return true;
      }

      return (
        latestFeedback.submissionType.round <
        latestSubmission.submissionType.round
      );
    }

    // Student logic
    if (isStudent) {
      // Allow creation if no submission exists
      if (!latestSubmission) {
        return true;
      }

      // Check if max rounds reached
      if (latestSubmission.submissionType.round >= assignment.maxRounds) {
        return false;
      }

      // Check if feedback is complete
      if (latestSubmission.feedbackComplete) {
        return false;
      }

      // Check if feedback exists
      if (!latestFeedback) {
        return false;
      }

      // Check if feedback is closed and rounds match
      return (
        latestSubmission.submissionType.round ===
          latestFeedback.submissionType.round && latestFeedback.closed
      );
    }

    return false;
  }

  static getCurrentRoundFromAssignment(assignment: AssignmentDto): number {
    // Handle null assignmentStatus
    // Defensive programming: handles edge cases like new assignments created after enrollment
    if (!assignment.assignmentStatus) {
      return 0;
    }

    const { latestSubmission } = assignment.assignmentStatus;

    // If latestSubmission is not null, get the round from it
    if (latestSubmission) {
      return latestSubmission.submissionType.round;
    }

    return 0;
  }

  async canUserAccessSubmission(
    organization: OrganizationDto,
    ownerId: number,
    submissionId: number,
  ): Promise<void> {
    const submission = await this.submissionRepository
      .createQueryBuilder('submission')
      .innerJoinAndSelect('submission.assignment', 'assignment')
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect('classTopic.class', 'class')
      .innerJoinAndSelect('classTopic.topic', 'topic')
      .innerJoinAndSelect('submission.student', 'student')
      .innerJoinAndSelect('submission.submissionType', 'submissionType')
      .innerJoinAndSelect(
        'submissionType.submissionTypeUsageType',
        'submissionTypeUsageType',
      )
      .innerJoinAndSelect('classTopic.coach', 'coach')
      .where('submission.id = :submissionId', { submissionId })
      .getOne();

    if (submission.closed) {
      throw new ForbiddenException(
        'User is not allowed to access closed submission',
      );
    }

    // Check if the student has access to the associated class topic
    await this.assignmentService.canUserAccessAssignment(
      organization,
      ownerId,
      submission.assignment.id,
    );

    // Coach check
    if (Number(this.userContext.getUserTypeId()) === USER_TYPE.COACH) {
      if (
        submission.submissionType.submissionTypeUsageType.id ===
        SUBMISSION_TYPE_USAGE_TYPE.DRAFT
      ) {
        throw new ForbiddenException(
          'User is not allowed to access draft submission',
        );
      }
    }

    // Student check
    if (Number(this.userContext.getUserTypeId()) === USER_TYPE.STUDENT) {
      if (Number(submission.student.id) !== this.userContext.getID(true)) {
        throw new ForbiddenException(
          'User is not allowed to access this submission',
        );
      }

      if (
        submission.submissionType.submissionTypeUsageType.id ===
        SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK
      ) {
        throw new ForbiddenException(
          'User is not allowed to access feedback submission',
        );
      }
    }
  }

  async uploadSubmissionDocument(
    organization: OrganizationDto,
    submission: SubmissionDto,
    file: null | Express.Multer.File,
    uploadSubmissionDocumentDto: UploadAssetDocumentDto,
  ) {
    let document = null;

    this.documentService.validateFileContent(
      file,
      uploadSubmissionDocumentDto.url,
    );

    if (
      !(await this.canUpdateSubmission(
        submission.assignment,
        submission.assignment.classTopic,
      ))
    ) {
      throw new ForbiddenException(
        'User is not allowed to upload document for this submission.',
      );
    }

    if (uploadSubmissionDocumentDto.url) {
      document = await this.documentService.uploadExternalDocument(
        organization,
        {
          url: uploadSubmissionDocumentDto.url,
          published: true,
          documentAccessPermissionId:
            uploadSubmissionDocumentDto.documentAccessPermissionId ||
            DOCUMENT_ACCESS_PERMISSION.STUDENT,
          title: uploadSubmissionDocumentDto.title,
        },
        submission.id,
        submission.submissionType.id === SUBMISSION_TYPE_USAGE_TYPE.DRAFT
          ? DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT
          : DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
      );
    }

    if (file) {
      document = await this.documentService.uploadInternalFile(
        organization,
        file,
        {
          file,
          published: true,
          documentAccessPermissionId:
            uploadSubmissionDocumentDto.documentAccessPermissionId ||
            DOCUMENT_ACCESS_PERMISSION.STUDENT,
          title: uploadSubmissionDocumentDto.title,
        },
        DOCUMENT_ACCESS_PERMISSION.STUDENT,
        submission.submissionType.id === SUBMISSION_TYPE_USAGE_TYPE.DRAFT
          ? DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT
          : DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
        submission.id,
      );
    }

    return plainToInstance(DocumentDto, document, {
      excludeExtraneousValues: true,
    });
  }

  /**
   * Get assignment status matrix for multiple students
   * Returns the current status of assignments for each student
   */
  async getStudentAssignmentStatusMatrix(
    organization: OrganizationDto,
    classId: number,
    classTopicId: number,
    requestDto: StudentAssignmentStatusMatrixRequestDto,
  ): Promise<StudentAssignmentStatusMatrixResponseDto> {
    // Get assignments for the class topic (filtered by assignmentIds if provided)
    const assignmentQueryBuilder = this.submissionRepository.manager
      .createQueryBuilder(Assignment, 'assignment')
      .leftJoinAndSelect('assignment.assignmentType', 'assignmentType')
      .leftJoinAndSelect('assignment.classTopic', 'classTopic')
      .leftJoinAndSelect('classTopic.class', 'class')
      .where('classTopic.id = :classTopicId', { classTopicId })
      .andWhere('class.organization = :organizationId', {
        organizationId: organization.id,
      });

    if (requestDto.assignmentIds && requestDto.assignmentIds.length > 0) {
      assignmentQueryBuilder.andWhere('assignment.id IN (:...assignmentIds)', {
        assignmentIds: requestDto.assignmentIds,
      });
    }

    const assignments = await assignmentQueryBuilder.getMany();

    // Get students data
    const studentQueryBuilder = this.submissionRepository.manager
      .createQueryBuilder(User, 'user')
      .where('user.id IN (:...studentIds)', {
        studentIds: requestDto.studentIds,
      })
      .andWhere('user.organizationId = :organizationId', {
        organizationId: organization.id,
      });

    const students = await studentQueryBuilder.getMany();

    // Get assignment statuses for these students and assignments
    const assignmentStatusQueryBuilder = this.submissionRepository.manager
      .createQueryBuilder(AssignmentStatus, 'assignmentStatus')
      .leftJoinAndSelect('assignmentStatus.user', 'user')
      .leftJoinAndSelect('assignmentStatus.assignment', 'assignment')
      .leftJoinAndSelect(
        'assignmentStatus.latestSubmission',
        'latestSubmission',
      )
      .leftJoinAndSelect('assignmentStatus.latestFeedback', 'latestFeedback')
      .leftJoinAndSelect(
        'assignmentStatus.assignmentOverallStatusType',
        'assignmentOverallStatusType',
      )
      .leftJoinAndSelect(
        'assignmentStatus.submissionStatusType',
        'submissionStatusType',
      )
      .where('assignmentStatus.user IN (:...studentIds)', {
        studentIds: requestDto.studentIds,
      })
      .andWhere('assignmentStatus.assignment IN (:...assignmentIds)', {
        assignmentIds: assignments.map((a) => a.id),
      });

    const assignmentStatuses = await assignmentStatusQueryBuilder.getMany();

    // Get all submissions for these students and assignments (for additional metadata)
    const submissionQueryBuilder = this.submissionRepository
      .createQueryBuilder('submission')
      .leftJoinAndSelect('submission.submissionType', 'submissionType')
      .leftJoinAndSelect(
        'submissionType.submissionTypeUsageType',
        'submissionTypeUsageType',
      )
      .leftJoinAndSelect(
        'submission.submissionStatusType',
        'submissionStatusType',
      )
      .leftJoinAndSelect('submission.assignment', 'assignment')
      .leftJoinAndSelect('submission.student', 'student')
      .where('submission.organization = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('submission.student IN (:...studentIds)', {
        studentIds: requestDto.studentIds,
      })
      .andWhere('submission.assignment IN (:...assignmentIds)', {
        assignmentIds: assignments.map((a) => a.id),
      })
      .andWhere('submission.deletedAt IS NULL')
      .orderBy('submission.submissionAt', 'DESC');

    const submissions = await submissionQueryBuilder.getMany();

    // Build the status matrix
    const statusMatrix: StudentAssignmentStatusDto[] = [];

    for (const student of students) {
      for (const assignment of assignments) {
        // Find assignment status for this student-assignment combination
        const assignmentStatus = assignmentStatuses.find(
          (as) =>
            as.user.id === student.id && as.assignment.id === assignment.id,
        );

        // Find submissions for this student-assignment combination (for metadata)
        const studentAssignmentSubmissions = submissions.filter(
          (s) =>
            s.student.id === student.id && s.assignment.id === assignment.id,
        );

        // Use database status as the source of truth
        let status = 'Not Started';
        let hasSubmission = false;
        let feedbackComplete = false;
        let latestSubmissionAt: Date | undefined;
        const submissionCount = studentAssignmentSubmissions.length;

        if (assignmentStatus?.assignmentOverallStatusType?.displayText) {
          // Use the reliable database status
          status = assignmentStatus.assignmentOverallStatusType.displayText;
        }

        if (studentAssignmentSubmissions.length > 0) {
          hasSubmission = true;

          // Sort by submission date to get the latest
          const sortedSubmissions = studentAssignmentSubmissions.sort(
            (a, b) =>
              new Date(b.submissionAt).getTime() -
              new Date(a.submissionAt).getTime(),
          );

          const latestSubmission = sortedSubmissions[0];
          latestSubmissionAt = latestSubmission.submissionAt;
          feedbackComplete = latestSubmission.feedbackComplete;

          // Debug logging for status matrix
          this.logger.debug('Status Matrix Debug:', {
            assignmentId: assignment.id,
            studentId: student.id,
            submissionId: latestSubmission.id,
            submissionAt: latestSubmission.submissionAt,
            plagiarized: latestSubmission.plagiarized,
            published: latestSubmission.published,
            readyToBePublished: latestSubmission.readyToBePublished,
            feedbackComplete: latestSubmission.feedbackComplete,
            databaseStatus:
              assignmentStatus?.assignmentOverallStatusType?.displayText,
            currentStatus: status,
          });

          // Do not override the database status; rely on displayText only for consistency

          // Debug final status
          this.logger.debug('Status Matrix Final Status:', {
            finalStatus: status,
            feedbackCompleteUsed: feedbackComplete,
          });
        }

        statusMatrix.push({
          studentId: student.id,
          assignmentId: assignment.id,
          status,
          hasSubmission,
          feedbackComplete,
          latestSubmissionAt,
          submissionCount,
        });
      }
    }

    return {
      students: plainToInstance(SimpleUserDto, students, {
        excludeExtraneousValues: true,
      }),
      assignments: plainToInstance(AssignmentDto, assignments, {
        excludeExtraneousValues: true,
      }),
      statusMatrix,
    };
  }
}
