/* eslint-disable prettier/prettier */
import {
  BadRequestException,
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
import { ASSIGNMENT_TYPE } from 'src/assignments/constants/assignment-type.constant';
import { AssignmentsByDateAssignmentDto } from 'src/assignments/dto/assignment/assignments-by-date-assignment.dto';
import { AssignmentsByDateDto } from 'src/assignments/dto/assignment/assignments-by-date.dto';
import {
  Brackets,
  In,
  QueryRunner,
  Repository,
  SelectQueryBuilder,
} from 'typeorm';
import { BookmarkService } from '../../../bookmarks/services/bookmark.service';
import { ClassTopicDto } from '../../../classes/dto/class-topic/class-topic.dto';
import { ClassDto } from '../../../classes/dto/class/classes.dto';
import { ClassTopic } from '../../../classes/entities/class-topic.entity';
import { ClassTopicService } from '../../../classes/services/class-topic.service';
import { ClassService } from '../../../classes/services/classes.service';
import { Order } from '../../../common/constants/order.constant';
import { FilterAssignmentsDto } from '../../../common/dto/dynamic-filters/filter-assignments.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { UploadAssetDocumentsDto } from '../../../common/dto/upload-asset-documents.dto';
import { DOCUMENT_ACCESS_PERMISSION } from '../../../documents/constants/document-access-permission.constant';
import { DOCUMENT_LINK_ID_TYPE } from '../../../documents/constants/document-link-id-type.constant';
import { DOCUMENT_TAG_FIELD_TYPE } from '../../../documents/constants/document-tag-field-type.constant';
import { DocumentDto } from '../../../documents/dto/document/document.dto';
import { DocumentLink } from '../../../documents/entities/document-link.entity';
import { DocumentTagTypeService } from '../../../documents/services/document-tag-type/document-tag-type.service';
import { DocumentTagService } from '../../../documents/services/document-tag/document-tag.service';
import { DocumentService } from '../../../documents/services/document/document.service';
import { Email } from '../../../emails/entities/email.entity';
import { EVENT_RECORD_TYPE } from '../../../events/constants/event-record-type-ids.constant';
import { Event } from '../../../events/entities/event.entity';
import { Language } from '../../../languages/entities/language.entity';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { USER_LINK_OBJECT_TYPE } from '../../../user/constants/user-link-object-type.constant';
import { USER_LINK_STATUS } from '../../../user/constants/user-link-status.constant';
import { USER_LINK_TYPE } from '../../../user/constants/user-link-type.constant';
import { USER_TYPE } from '../../../user/constants/user-type.constant';
import { CoachResolverService } from '../../../user/services/coach-resolver/coach-resolver.service';
import { UserLinkService } from '../../../user/services/user-link/user-link.service';
import { UserContext } from '../../../user/services/user/user-context.service';
import { UserService } from '../../../user/services/user/user.service';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../../constants/assignment-overall-status-type.constant';
import { ASSIGNMENT_SORT_TYPE } from '../../constants/assignment-sort.constant';
import {
  COACH_STATUS_CODES,
  getCoachStatus,
  getStudentStatus,
  STUDENT_STATUS_CODES,
  type CoachStatusCode,
  type StatusObject,
  type StudentStatusCode,
} from '../../constants/assignment-status-codes.constant';
import { RUBRIC_NAME_OBJECT_TYPE } from '../../constants/rubric-name-object-type.constant';
import { SUBMISSION_STATUS_TYPE } from '../../constants/submission-status-type.constant';
import { SUBMISSION_TYPE_USAGE_TYPE } from '../../constants/submission-type-usage-type.constant';
import { AdminAssignmentOverviewDto } from '../../dto/assignment/admin-assignment-overview.dto';
import { AssignmentAdminSearchDto } from '../../dto/assignment/assignment-admin-search.dto';
import { AssignmentDetailsDto } from '../../dto/assignment/assignment-details.dto';
import { AssignmentInMenuDto } from '../../dto/assignment/assignment-in-menu.dto';
import { AssignmentSearchDto } from '../../dto/assignment/assignment-search.dto';
import { AssignmentDto } from '../../dto/assignment/assignment.dto';
import { CloneAssignmentDto } from '../../dto/assignment/clone-assignment.dto';
import { CreateAdminAssignmentDto } from '../../dto/assignment/create-assignment.dto';
import { RichContentResultDto } from '../../dto/assignment/rich-content-result.dto';
import { RichContentSearchDto } from '../../dto/assignment/rich-content-search.dto';
import { UpdateAdminAssignmentDto } from '../../dto/assignment/update-admin-assignment.dto';
import { UpdateAssignmentDto } from '../../dto/assignment/update-assignment.dto';
import { AssignmentClassification } from '../../entities/assignment-classification.entity';
import { AssignmentEssayType } from '../../entities/assignment-essay-type.entity';
import { AssignmentJournalType } from '../../entities/assignment-journal-type.entity';
import { AssignmentStatus } from '../../entities/assignment-status.entity';
import { AssignmentType } from '../../entities/assignment-type.entity';
import { AssignmentWritingPromptType } from '../../entities/assignment-writing-prompt-type.entity';
import { Assignment } from '../../entities/assignment.entity';
import { FeedbackGrade } from '../../entities/feedback-grade.entity';
import { FeedbackKnowledgePoint } from '../../entities/feedback-knowledge-point.entity';
import { ReadingDifficultyLevel } from '../../entities/reading-difficulty-level.entity';
import { RubricName } from '../../entities/rubric-name.entity';
import { SubmissionVideo } from '../../entities/submission-video.entity';
import { Submission } from '../../entities/submission.entity';
import { FeedbackGradeService } from '../feedback/feedback-grade.service';
import { FeedbackKnowledgePointService } from '../feedback/feedback-knowledge-point.service';
import { KnowledgePointOwnerService } from '../knowledge-point/knowledge-point-owner.service';
import { KnowledgePointService } from '../knowledge-point/knowledge-point.service';
import { RubricNameService } from '../rubric/rubric-name.service';
import { RubricTypeService } from '../rubric/rubric-type.service';
import { AssignmentStatusService } from './assignment-status.service';

@Injectable()
export class AssignmentService {
  private readonly logger = new Logger(AssignmentService.name);
  constructor(
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,
    @InjectRepository(AssignmentStatus)
    private readonly assignmentStatusRepository: Repository<AssignmentStatus>,
    @InjectRepository(Submission)
    private readonly submissionRepository: Repository<Submission>,
    private readonly languageContext: LanguageContext,
    private readonly userContext: UserContext,
    @Inject(forwardRef(() => ClassService))
    private readonly classService: ClassService,
    @Inject(forwardRef(() => ClassTopicService))
    private readonly classTopicService: ClassTopicService,
    private readonly knowledgePointService: KnowledgePointService,
    private readonly rubricTypeService: RubricTypeService,
    private readonly rubricNameService: RubricNameService,
    private readonly assignmentStatusService: AssignmentStatusService,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
    @Inject(forwardRef(() => BookmarkService))
    private readonly bookmarkService: BookmarkService,
    private readonly eventEmitter: EventEmitter2,
    @Inject(forwardRef(() => UserService))
    private readonly userService: UserService,
    private readonly userLinkService: UserLinkService,
    private readonly documentTagService: DocumentTagService,
    private readonly documentTagTypeService: DocumentTagTypeService,
    private readonly coachResolverService: CoachResolverService,
    @Inject(forwardRef(() => KnowledgePointOwnerService))
    private readonly knowledgePointOwnerService: KnowledgePointOwnerService,
    private readonly feedbackKnowledgePointService: FeedbackKnowledgePointService,
    private readonly feedbackGradeService: FeedbackGradeService,
  ) {}

  async findOne(
    organization: OrganizationDto,
    id: number,
    studentId?: number,
  ): Promise<AssignmentDto> {
    const queryBuilder = this.getQueryBuilder(
      this.userContext.getID(true),
      this.userContext.getUserTypeId(),
      studentId,
      { includeLatest: true },
    );

    // Add where for the class and classTopic
    queryBuilder.andWhere('assignment.id = :assignmentId', {
      assignmentId: id,
    });

    // Scope to organization and language for determinism and safety
    queryBuilder.andWhere('classTopic.organizationId = :organizationId', {
      organizationId: organization.id,
    });
    queryBuilder.andWhere('assignment.languageId = :lang', {
      lang: this.languageContext.getID(),
    });

    queryBuilder.limit(1);

    const {
      entities: [assignment],
      raw: [rawData],
    } = await queryBuilder.getRawAndEntities();

    if (!assignment) {
      throw new NotFoundException(`Assignment with ID "${id}" not found`);
    }

    const knowledgePointsGroups =
      await this.knowledgePointService.getKnowledgePoints(
        id,
        rawData?.assignment_classTopicId,
        rawData?.classTopic_classId,
        organization.id,
      );

    const relatedRubricName =
      await this.rubricNameService.findRubricNameByObjectType(
        RUBRIC_NAME_OBJECT_TYPE.ASSIGNMENT,
        id,
      );
    const rubricTypes = relatedRubricName
      ? await this.rubricTypeService.findByRubricNameId(relatedRubricName.id)
      : [];

    const documents = await this.documentService.getDocumentsForAssignment(
      organization,
      id,
      this?.userContext?.getUserTypeId(),
    );

    const classDocuments = await this.documentService.getDocumentsForClass(
      organization,
      rawData?.classTopic_classId,
      this?.userContext?.getUserTypeId(),
    );

    const bookmarkId = await this.bookmarkService.findOneForAssignment(
      this.userContext.getID(true),
      id,
    );

    const classTopicDocuments =
      await this.documentService.getDocumentsForClassTopic(
        organization,
        assignment.classTopic?.id,
        this?.userContext?.getUserTypeId(),
      );

    return plainToInstance(
      AssignmentDto,
      {
        rubricTypes,
        knowledgePointsGroups,
        documents,
        classDocuments,
        classTopicDocuments,
        bookmarkId,
        studentClassStatus: {
          id: rawData.studentClassStatus_id,
          classClosed: rawData.studentClassStatus_classClosed,
          averageGrade: rawData.studentClassStatus_averageGrade,
          studentProgress: {
            id: rawData.studentProgress_id,
            studentProgress: {
              id: rawData.studentProgress_id,
              progress: rawData.studentProgress_progress,
              code: rawData.studentProgress_code,
            },
          },
        },
        ...assignment,
      },
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: AssignmentAdminSearchDto,
    filtered: boolean = true,
    classInstance?: ClassDto,
    classTopic?: ClassTopicDto,
    opts?: { includes?: Set<string> },
  ): Promise<PageDto<AssignmentDto>> {
    const includes = opts?.includes ?? new Set<string>();
    const includesLower = new Set<string>(
      Array.from(includes).map((v) => v.toLowerCase()),
    );

    const queryBuilder =
      this.assignmentRepository.createQueryBuilder('assignment');

    // Base minimal selection - only what the UI actually needs
    queryBuilder
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect('classTopic.class', 'class')
      .innerJoinAndSelect('classTopic.topic', 'topic')
      .innerJoinAndSelect('assignment.assignmentType', 'assignmentType')
      .select([
        // Assignment fields the UI uses
        'assignment.id',
        'assignment.assignmentName',
        'assignment.createdAt',
        'assignment.dueDate',
        'assignment.updatedAt',
        'assignment.order', // Needed for sorting
        'assignment.active', // Needed for admin inactive status display
        'assignment.maxRounds',
        'assignment.isFree',
        // Class topic fields the UI uses
        'classTopic.id',
        'classTopic.title',
        // Topic fields the UI uses - null safe
        'topic.id',
        'topic.topicName',
        // Class fields the UI uses - null safe
        'class.id',
        'class.className',
        // Assignment type fields the UI uses - null safe
        'assignmentType.id',
        'assignmentType.assignmentType',
      ]);

    // Always include class joins when coaches include is requested or when class include is requested
    // This ensures coach filtering and search work correctly
    if (
      includes.has('class') ||
      includes.has('coaches') ||
      includes.size === 0
    ) {
      queryBuilder
        .leftJoinAndSelect('class.coach', 'classCoach')
        .leftJoinAndSelect('classTopic.coach', 'topicCoach');
    }

    // Performance optimization: limit expensive includes for complex queries
    const isComplexQuery =
      pageOptionsDto.student &&
      (includesLower.has('latestsubmission') ||
        includesLower.has('latestfeedback')) &&
      includesLower.has('progress') &&
      includesLower.has('coaches');

    // Log performance warning for complex queries
    if (isComplexQuery) {
      this.logger.warn(
        `Complex query detected with student filter and multiple includes. Consider splitting into separate API calls for better performance.`,
        {
          studentCount: pageOptionsDto.student?.length,
          includes: Array.from(includes),
          take: pageOptionsDto.take,
        },
      );
    }

    // Conditional joins based on includes - student scoped when student[] is provided
    if (
      includesLower.has('status') ||
      includesLower.has('latestsubmission') ||
      includesLower.has('latestfeedback') ||
      pageOptionsDto.student
    ) {
      if (pageOptionsDto.student) {
        // When student[] is provided, limit assignmentStatus to those students only
        queryBuilder
          .leftJoinAndSelect(
            'assignment.assignmentStatus',
            'assignmentStatus',
            'assignmentStatus.assignmentId = assignment.id AND assignmentStatus.userId IN (:...student)',
            { student: pageOptionsDto.student },
          )
          .leftJoinAndSelect(
            'assignmentStatus.assignmentOverallStatusType',
            'assignmentOverallStatusType',
          )
          .leftJoinAndSelect(
            'assignmentStatus.submissionStatusType',
            'submissionStatusType',
          )
          .leftJoin('assignmentStatus.user', 'user')
          .addSelect([
            'assignmentStatus.id',
            'assignmentStatus.createdAt',
            'assignmentStatus.updatedAt',
            'assignmentOverallStatusType.id',
            'assignmentOverallStatusType.assignmentOverallStatus',
            'assignmentOverallStatusType.displayText',
            'submissionStatusType.id',
            'submissionStatusType.submissionStatusTypeName',
          ]);
      } else {
        queryBuilder
          .leftJoinAndSelect('assignment.assignmentStatus', 'assignmentStatus')
          .leftJoinAndSelect(
            'assignmentStatus.assignmentOverallStatusType',
            'assignmentOverallStatusType',
          )
          .leftJoinAndSelect(
            'assignmentStatus.submissionStatusType',
            'submissionStatusType',
          )
          .leftJoin('assignmentStatus.user', 'user')
          .addSelect([
            'assignmentStatus.id',
            'assignmentStatus.createdAt',
            'assignmentStatus.updatedAt',
            'assignmentOverallStatusType.id',
            'assignmentOverallStatusType.assignmentOverallStatus',
            'assignmentOverallStatusType.displayText',
            'submissionStatusType.id',
            'submissionStatusType.submissionStatusTypeName',
          ]);
      }
    }

    if (includesLower.has('latestsubmission')) {
      queryBuilder
        .leftJoinAndSelect(
          'assignmentStatus.latestSubmission',
          'latestSubmission',
        )
        .leftJoinAndSelect(
          'latestSubmission.submissionStatusType',
          'latestSubmissionSubmissionStatusType',
        )
        .leftJoinAndSelect(
          'latestSubmission.student',
          'latestSubmissionStudent',
        )
        .leftJoinAndSelect(
          'latestSubmission.submissionType',
          'latestSubmissionSubmissionType',
        )
        .leftJoinAndSelect(
          'latestSubmissionSubmissionType.submissionTypeUsageType',
          'latestSubmissionSubmissionTypeUsageType',
        )
        .addSelect([
          'latestSubmission.id',
          'latestSubmission.submissionAt',
          'latestSubmissionSubmissionStatusType.id',
          'latestSubmissionSubmissionStatusType.submissionStatusTypeName',
          'latestSubmissionSubmissionType.round',
          'latestSubmissionSubmissionTypeUsageType.submissionTypeUsageName',
          'latestSubmissionStudent.id', // Always include student id
        ]);
    }

    if (includesLower.has('latestfeedback')) {
      queryBuilder
        .leftJoinAndSelect('assignmentStatus.latestFeedback', 'latestFeedback')
        .leftJoinAndSelect(
          'latestFeedback.submissionStatusType',
          'latestFeedbackSubmissionStatusType',
        )
        .leftJoinAndSelect('latestFeedback.student', 'latestFeedbackStudent')
        .leftJoinAndSelect(
          'latestFeedback.submissionType',
          'latestFeedbackSubmissionType',
        )
        .leftJoinAndSelect(
          'latestFeedbackSubmissionType.submissionTypeUsageType',
          'latestFeedbackSubmissionTypeUsageType',
        )
        .addSelect([
          'latestFeedback.id',
          'latestFeedback.submissionAt',
          'latestFeedbackSubmissionStatusType.id',
          'latestFeedbackSubmissionStatusType.submissionStatusTypeName',
          'latestFeedbackSubmissionType.round',
          'latestFeedbackSubmissionTypeUsageType.submissionTypeUsageName',
          'latestFeedbackStudent.id', // Always include student id
        ]);
    }

    if (includes.has('progress')) {
      queryBuilder
        .leftJoin(
          'student_class_status',
          'studentClassStatus',
          'studentClassStatus.classId = class.id',
        )
        .leftJoin(
          'student_progress',
          'studentProgress',
          'studentProgress.id = studentClassStatus.studentProgressId',
        )
        .addSelect([
          'studentClassStatus.id',
          'studentClassStatus.createdAt',
          'studentProgress.id',
          'studentProgress.progress',
        ]);
    }

    // Add where for the class and classTopic
    if (filtered) {
      queryBuilder
        .andWhere('classTopic.id = :classTopicId', {
          classTopicId: classTopic.id,
        })
        .andWhere('class.id = :classId', {
          classId: classInstance.id,
        });
    }

    // Add organization filter
    queryBuilder.andWhere('classTopic.organizationId = :organizationId', {
      organizationId: organization.id,
    });

    // Search - only search in available fields
    if (pageOptionsDto.search) {
      const searchTerm = pageOptionsDto.search.trim();
      const searchConditions = [
        'assignment.assignmentName ILIKE :search',
        'assignment.assignmentInstructions ILIKE :search',
        'assignment."assignmentDescription" ILIKE :search',
        'assignmentType.assignmentType ILIKE :search',
        'assignmentType.code ILIKE :search',
        'class.className ILIKE :search',
        'topic.topicName ILIKE :search',
        'classTopic.title ILIKE :search',
        'classTopic.description ILIKE :search',
      ];

      // Add coach search fields when class joins are available (class, coaches includes, or default)
      if (
        includes.has('class') ||
        includes.has('coaches') ||
        includes.size === 0
      ) {
        searchConditions.push(
          'classCoach.firstName ILIKE :search',
          'classCoach.lastName ILIKE :search',
          'classCoach.fullUserName ILIKE :search',
          'classCoach.middleName ILIKE :search',
          'topicCoach.firstName ILIKE :search',
          'topicCoach.lastName ILIKE :search',
          'topicCoach.fullUserName ILIKE :search',
          'topicCoach.middleName ILIKE :search',
        );
      }

      queryBuilder.andWhere(`(${searchConditions.join(' OR ')})`, {
        search: `%${searchTerm}%`,
      });
    }

    if (pageOptionsDto.assignmentFrom) {
      queryBuilder.andWhere('assignment.createdAt >= :createdAtFrom', {
        createdAtFrom: pageOptionsDto.assignmentFrom,
      });
    }

    if (pageOptionsDto.assignmentTo) {
      queryBuilder.andWhere('assignment.createdAt <= :createdAtTo', {
        createdAtTo: pageOptionsDto.assignmentTo,
      });
    }

    if (pageOptionsDto.dueDateFrom) {
      queryBuilder.andWhere('assignment.dueDate >= :dueDateFrom', {
        dueDateFrom: pageOptionsDto.dueDateFrom,
      });
    }

    if (pageOptionsDto.dueDateTo) {
      queryBuilder.andWhere('assignment.dueDate <= :dueDateTo', {
        dueDateTo: pageOptionsDto.dueDateTo,
      });
    }

    if (pageOptionsDto.lastUpdatedDateFrom) {
      queryBuilder.andWhere('assignment.updatedAt >= :lastUpdatedDateFrom', {
        lastUpdatedDateFrom: pageOptionsDto.lastUpdatedDateFrom,
      });
    }

    if (pageOptionsDto.lastUpdatedDateTo) {
      queryBuilder.andWhere('assignment.updatedAt <= :lastUpdatedDateTo', {
        lastUpdatedDateTo: pageOptionsDto.lastUpdatedDateTo,
      });
    }

    if (pageOptionsDto.createdAtFrom) {
      queryBuilder.andWhere('assignment.createdAt >= :createdAtFromFilter', {
        createdAtFromFilter: pageOptionsDto.createdAtFrom,
      });
    }

    if (pageOptionsDto.createdAtTo) {
      queryBuilder.andWhere('assignment.createdAt <= :createdAtToFilter', {
        createdAtToFilter: pageOptionsDto.createdAtTo,
      });
    }

    if (pageOptionsDto.assignmentType) {
      if (Array.isArray(pageOptionsDto.assignmentType)) {
        queryBuilder.andWhere(
          'assignment.assignmentTypeId IN (:...assignmentType)',
          {
            assignmentType: pageOptionsDto.assignmentType,
          },
        );
      } else {
        queryBuilder.andWhere('assignment.assignmentTypeId = :assignmentType', {
          assignmentType: pageOptionsDto.assignmentType,
        });
      }
    }

    if (pageOptionsDto.dueDateWeek) {
      if (Array.isArray(pageOptionsDto.dueDateWeek)) {
        queryBuilder.andWhere('assignment.dueDateWeek IN (:...dueDateWeek)', {
          dueDateWeek: pageOptionsDto.dueDateWeek,
        });
      } else {
        queryBuilder.andWhere('assignment.dueDateWeek = :dueDateWeek', {
          dueDateWeek: pageOptionsDto.dueDateWeek,
        });
      }
    }

    if (pageOptionsDto.active !== null) {
      queryBuilder.andWhere('assignment.active = :active', {
        active: pageOptionsDto.active,
      });
    }

    // Note: 'closed' filter removed - column doesn't exist in assignment table
    // If this functionality is needed, it should be implemented through a different approach

    // Filter by specific assignment ID
    if (pageOptionsDto.assignmentId) {
      queryBuilder.andWhere('assignment.id = :assignmentId', {
        assignmentId: pageOptionsDto.assignmentId,
      });
    }

    // Coach filtering - optimized for performance
    if (pageOptionsDto.coach) {
      if (pageOptionsDto.student && pageOptionsDto.student.length > 0) {
        // When student filter is provided, use EXISTS subqueries for better performance
        // This avoids the expensive cartesian product from multiple LEFT JOINs
        queryBuilder.andWhere(
          `(
            classCoach.id IN (:...coachIds) OR 
            topicCoach.id IN (:...coachIds) OR
            EXISTS (
              SELECT 1 FROM user_class_coach ucc 
              WHERE ucc."classId" = class.id 
                AND ucc."organizationId" = :organizationId 
                AND ucc."userId" IN (:...student)
                AND ucc."coachId" IN (:...coachIds)
                AND ucc."deletedAt" IS NULL
            ) OR
            EXISTS (
              SELECT 1 FROM user_link ul
              JOIN user_link_object_type ulot ON ul."userLinkObjectTypeId" = ulot.id
              WHERE ul."fromId" IN (:...student)
                AND ul."toId" IN (:...coachIds)
                AND ul."userLinkTypeId" = :userLinkTypeId
                AND ul."userLinkStatusId" = :userLinkStatusId
                AND (ul."expirationDate" IS NULL OR ul."expirationDate" >= :now)
                AND ulot.code = :userLinkObjectTypeCode
                AND ul."deletedAt" IS NULL
            )
          )`,
          {
            coachIds: pageOptionsDto.coach,
            organizationId: organization.id,
            student: pageOptionsDto.student,
            userLinkTypeId: USER_LINK_TYPE.STUDENT_COACH,
            userLinkStatusId: USER_LINK_STATUS.ACTIVE,
            now: new Date(),
            userLinkObjectTypeCode: USER_LINK_OBJECT_TYPE.USER,
          },
        );
      } else if (
        includes.has('class') ||
        includes.has('coaches') ||
        includes.size === 0
      ) {
        // When no student filter, only check class and topic coaches
        queryBuilder.andWhere(
          '(classCoach.id IN (:...coachIds) OR topicCoach.id IN (:...coachIds))',
          { coachIds: pageOptionsDto.coach },
        );
      }
    }

    // Class filtering
    if (pageOptionsDto.class) {
      queryBuilder.andWhere('class.id IN (:...class)', {
        class: pageOptionsDto.class,
      });
    }

    // ClassTopic filtering
    if (pageOptionsDto.classTopic) {
      queryBuilder.andWhere('classTopic.id IN (:...classTopic)', {
        classTopic: pageOptionsDto.classTopic,
      });
    }

    // Student filtering with proper status scoping
    if (pageOptionsDto.student) {
      if (
        pageOptionsDto.assignmentOverallStatusType &&
        pageOptionsDto.assignmentOverallStatusType.length > 0
      ) {
        // When both student and status filters are provided, apply status filter only to those students
        queryBuilder.andWhere(
          `EXISTS (
            SELECT 1 FROM assignment_status s
            WHERE s."assignmentId" = assignment.id
              AND s."userId" IN (:...student)
              AND s."assignmentOverallStatusTypeId" IN (:...assignmentOverallStatusType)
          )`,
          {
            student: pageOptionsDto.student,
            assignmentOverallStatusType:
              pageOptionsDto.assignmentOverallStatusType,
          },
        );
      } else {
        // When only student filter is provided, show assignments where those students have any status
        queryBuilder.andWhere(
          `EXISTS (
            SELECT 1 FROM assignment_status s
            WHERE s."assignmentId" = assignment.id
              AND s."userId" IN (:...student)
          )`,
          {
            student: pageOptionsDto.student,
          },
        );
      }
    } else if (pageOptionsDto.assignmentOverallStatusType) {
      // When only status filter is provided (no student filter), apply to any assignment status
      queryBuilder.andWhere(
        'assignmentStatus.assignmentOverallStatusTypeId IN (:...assignmentOverallStatusType)',
        {
          assignmentOverallStatusType:
            pageOptionsDto.assignmentOverallStatusType,
        },
      );
    }

    queryBuilder
      .orderBy(
        `assignment.${pageOptionsDto.sortType || ASSIGNMENT_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('assignment.assignmentName', pageOptionsDto.order)
      .addOrderBy('assignment.createdAt', pageOptionsDto.order);

    // Build count using COUNT(DISTINCT assignment.id) to ensure accurate totals with LEFT JOINs/EXISTS
    const countQueryBuilder = queryBuilder.clone();
    countQueryBuilder
      .skip(undefined as any)
      .take(undefined as any)
      .orderBy(undefined as any);
    countQueryBuilder.select('COUNT(DISTINCT assignment.id)', 'cnt');
    const { cnt } = (await countQueryBuilder.getRawOne()) as {
      cnt: string | number;
    };

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);
    
    // Get entities - isFree is included since we explicitly selected it
    const entities = await queryBuilder.getMany();

    // For the fast path, we'll still fetch documents but only for the current page
    const entitiesWithDocuments = await Promise.all(
      entities.map(async (entity) => {
        // Extract isFree from entity (should be available since we selected it)
        // Ensure isFree is a proper boolean, defaulting to false
        const finalIsFreeValue = entity.isFree === undefined || entity.isFree === null 
          ? false 
          : Boolean(entity.isFree);
        
        const documents = await this.documentService.getDocumentsForAssignment(
          organization,
          entity.id,
        );

        const classDocuments = await this.documentService.getDocumentsForClass(
          organization,
          entity.classTopic?.class?.id,
          this?.userContext?.getUserTypeId(),
        );

        const classTopicDocuments =
          await this.documentService.getDocumentsForClassTopic(
            organization,
            entity.classTopic?.id,
            this?.userContext?.getUserTypeId(),
          );
        
        const base = {
          documents,
          classDocuments,
          classTopicDocuments,
          // Ensure class is always present with null safety
          class: entity.classTopic?.class
            ? {
                id: entity.classTopic.class.id,
                className: entity.classTopic.class.className,
              }
            : null,
          ...entity,
          // Set isFree after spreading entity to ensure it overrides any undefined value
          isFree: finalIsFreeValue,
        };

        // Always return coaches object when requested, with consistent keys even if null
        if (includes.has('coaches')) {
          const coaches = await this.coachResolverService.getAssignmentCoaches(
            organization,
            entity.id,
            pageOptionsDto.student?.[0] ?? this.userContext.getID(true),
          );
          (base as any).coaches = coaches ?? {
            studentClassCoach: null,
            classCoach: null,
            lessonCoach: null,
            userCoach: null,
          };
        }

        return base;
      }),
    );

    const pageMetaDto = new PageMetaDto({
      itemCount: Number(cnt) || 0,
      pageOptionsDto,
    });

    const plainedEntities = plainToInstance(
      AssignmentDto,
      entitiesWithDocuments,
      {
        excludeExtraneousValues: true,
      },
    );

    return new PageDto(AssignmentDto, plainedEntities, pageMetaDto);
  }

  async findAllByStatus(
    organization: OrganizationDto,
    pageOptionsDto: AssignmentAdminSearchDto,
  ): Promise<PageDto<any>> {
    const queryBuilder =
      this.assignmentStatusRepository.createQueryBuilder('assignmentStatus');

    // Add class and classTopic to the query
    queryBuilder
      .innerJoinAndSelect('assignmentStatus.assignment', 'assignment')
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect(
        'classTopic.class',
        'class',
        'class.id = classTopic.classId',
      )
      .innerJoinAndSelect(
        'classTopic.topic',
        'topic',
        'topic.id = classTopic.topicId',
      );

    // Add user
    queryBuilder.innerJoinAndSelect('assignmentStatus.user', 'user');

    // Add coach to class topic if not null
    queryBuilder.leftJoinAndSelect(
      'classTopic.coach',
      'topicCoach',
      'topicCoach.id = classTopic.coachId',
    );

    // Add coach to class if not null
    queryBuilder.leftJoinAndSelect(
      'class.coach',
      'classCoach',
      'classCoach.id = class.coachId',
    );

    // coach by user link (filter by object type CODE, not numeric id)
    queryBuilder
      .leftJoinAndSelect(
        'user_link',
        'userLink',
        'userLink.fromId = user.id AND userLink.userLinkTypeId = :userLinkTypeId AND userLink.userLinkStatusId = :userLinkStatusId',
        {
          userLinkTypeId: USER_LINK_TYPE.STUDENT_COACH,
          userLinkStatusId: USER_LINK_STATUS.ACTIVE,
        },
      )
      .leftJoin(
        'user_link_object_type',
        'userLinkObjectType',
        'userLink.userLinkObjectTypeId = userLinkObjectType.id AND userLinkObjectType.code = :userLinkObjectTypeCode',
        { userLinkObjectTypeCode: USER_LINK_OBJECT_TYPE.USER },
      );

    // Add assignment type, status and classification
    queryBuilder
      .innerJoinAndSelect('assignment.assignmentType', 'assignmentType')
      .innerJoinAndSelect(
        'assignment.assignmentClassification',
        'assignmentClassification',
      );

    // Reading difficulty level
    queryBuilder.leftJoinAndSelect(
      'assignment.readingDifficultyLevel',
      'readingDifficultyLevel',
    );

    // Rubric name
    queryBuilder.leftJoinAndSelect('assignment.rubricName', 'rubricName');

    // Search
    if (pageOptionsDto.assignmentFrom) {
      queryBuilder.andWhere('assignment.createdAt >= :createdAtFrom', {
        createdAtFrom: pageOptionsDto.assignmentFrom,
      });
    }

    if (pageOptionsDto.assignmentTo) {
      queryBuilder.andWhere('assignment.createdAt <= :createdAtTo', {
        createdAtTo: pageOptionsDto.assignmentTo,
      });
    }

    if (pageOptionsDto.dueDateFrom) {
      queryBuilder.andWhere('assignment.dueDate >= :dueDateFrom', {
        dueDateFrom: pageOptionsDto.dueDateFrom,
      });
    }

    if (pageOptionsDto.dueDateTo) {
      queryBuilder.andWhere('assignment.dueDate <= :dueDateTo', {
        dueDateTo: pageOptionsDto.dueDateTo,
      });
    }

    if (pageOptionsDto.assignmentType) {
      if (Array.isArray(pageOptionsDto.assignmentType)) {
        queryBuilder.andWhere(
          'assignment.assignmentTypeId IN (:...assignmentType)',
          {
            assignmentType: pageOptionsDto.assignmentType,
          },
        );
      } else {
        queryBuilder.andWhere('assignment.assignmentTypeId = :assignmentType', {
          assignmentType: pageOptionsDto.assignmentType,
        });
      }
    }

    if (pageOptionsDto.classTopic) {
      if (Array.isArray(pageOptionsDto.classTopic)) {
        queryBuilder.andWhere('assignment.classTopicId IN (:...classTopic)', {
          classTopic: pageOptionsDto.classTopic,
        });
      } else {
        queryBuilder.andWhere('assignment.classTopicId = :classTopicId', {
          classTopicId: pageOptionsDto.classTopic,
        });
      }
    }

    if (pageOptionsDto.assignmentOverallStatusType) {
      if (Array.isArray(pageOptionsDto.assignmentOverallStatusType)) {
        queryBuilder.andWhere(
          'assignmentStatus.assignmentOverallStatusType IN (:...assignmentOverallStatusType)',
          {
            assignmentOverallStatusType:
              pageOptionsDto.assignmentOverallStatusType,
          },
        );
      } else {
        queryBuilder.andWhere(
          'assignmentStatus.assignmentOverallStatusTypeId = :assignmentOverallStatusType',
          {
            assignmentOverallStatusType:
              pageOptionsDto.assignmentOverallStatusType,
          },
        );
      }
    }

    if (pageOptionsDto.dueDateWeek) {
      if (Array.isArray(pageOptionsDto.dueDateWeek)) {
        queryBuilder.andWhere('assignment.dueDateWeek IN (:...dueDateWeek)', {
          dueDateWeek: pageOptionsDto.dueDateWeek,
        });
      } else {
        queryBuilder.andWhere('assignment.dueDateWeek = :dueDateWeek', {
          dueDateWeek: pageOptionsDto.dueDateWeek,
        });
      }
    }

    if (pageOptionsDto.active !== null) {
      queryBuilder.andWhere('assignment.active = :active', {
        active: pageOptionsDto.active,
      });
    }

    // Note: 'closed' filter removed - column doesn't exist in assignment table
    // If this functionality is needed, it should be implemented through a different approach

    queryBuilder
      .orderBy(
        `assignment.${pageOptionsDto.sortType || ASSIGNMENT_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('assignment.assignmentName', pageOptionsDto.order)
      .addOrderBy('assignment.createdAt', pageOptionsDto.order);

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();

    const { entities: assignments } = await queryBuilder.getRawAndEntities();

    const entities = await Promise.all(
      assignments.map(async (entity) => {
        const documents = await this.documentService.getDocumentsForAssignment(
          organization,
          entity.id,
        );

        const classDocuments = await this.documentService.getDocumentsForClass(
          organization,
          entity.assignment.classTopic?.class?.id,
          this?.userContext?.getUserTypeId(),
        );

        const classTopicDocuments =
          await this.documentService.getDocumentsForClassTopic(
            organization,
            entity.assignment.classTopic?.class?.id,
            this?.userContext?.getUserTypeId(),
          );

        return {
          documents,
          classDocuments,
          classTopicDocuments,
          ...entity,
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(AssignmentDto, entities, pageMetaDto);
  }

  async create(
    organization: OrganizationDto,
    createAssignmentDto: CreateAdminAssignmentDto,
    files?: {
      studentFiles?: Express.Multer.File[];
      coachFiles?: Express.Multer.File[];
    },
  ): Promise<AssignmentDto> {
    // start transaction
    const queryRunner =
      this.assignmentRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const assignment = new Assignment();
      assignment.assignmentName = createAssignmentDto.assignmentName;
      assignment.dueDate = createAssignmentDto.dueDate;
      assignment.assignmentInstructions =
        createAssignmentDto.assignmentInstructions;
      assignment.assignmentDescription =
        createAssignmentDto.assignmentDescription;
      assignment.maxRounds = createAssignmentDto.maxRounds;
      assignment.publishingAllowed = createAssignmentDto.publishingAllowed;
      assignment.turnAroundTime = createAssignmentDto.turnAroundTime;
      assignment.order = createAssignmentDto.order || 0;
      assignment.active = createAssignmentDto.active ?? true;
      assignment.isFree = createAssignmentDto.isFree ?? false;
      assignment.lastSave = new Date(); // @Szymon - what is it?

      if (createAssignmentDto.essayWordLimitMin !== undefined) {
        assignment.essayWordLimitMin = createAssignmentDto.essayWordLimitMin;
      }

      if (createAssignmentDto.essayWordLimitMax !== undefined) {
        assignment.essayWordLimitMax = createAssignmentDto.essayWordLimitMax;
      }

      // For Recording assignments, validate duration limits (stored in word limit fields)
      if (createAssignmentDto.assignmentTypeId === ASSIGNMENT_TYPE.RECORDING) {
        const { essayWordLimitMin, essayWordLimitMax } = createAssignmentDto;

        // Early return if no duration limits are provided
        if (
          essayWordLimitMin === undefined ||
          essayWordLimitMax === undefined
        ) {
          // No validation needed if limits are not provided
        } else {
          // Validate non-negative duration limits
          if (essayWordLimitMin < 0 || essayWordLimitMax < 0) {
            throw new BadRequestException(
              'Video duration limits must be non-negative',
            );
          }

          // Validate minimum is not greater than maximum
          if (essayWordLimitMin > essayWordLimitMax) {
            throw new BadRequestException(
              'Video duration minimum must be less than or equal to maximum',
            );
          }
        }
      }

      if (createAssignmentDto.assignmentEssayTypeId) {
        assignment.assignmentEssayType = {
          id: createAssignmentDto.assignmentEssayTypeId,
        } as AssignmentEssayType;
      }

      if (createAssignmentDto.assignmentJournalTypeId) {
        assignment.assignmentJournalType = {
          id: createAssignmentDto.assignmentJournalTypeId,
        } as AssignmentJournalType;
      }

      if (createAssignmentDto.assignmentWritingPromptTypeId) {
        assignment.assignmentWritingPromptType = {
          id: createAssignmentDto.assignmentWritingPromptTypeId,
        } as AssignmentWritingPromptType;
      }

      assignment.assignmentType = {
        id: createAssignmentDto.assignmentTypeId,
      } as AssignmentType;

      assignment.readingDifficultyLevel = {
        id: createAssignmentDto.readingDifficultyLevelId,
      } as ReadingDifficultyLevel;

      if (createAssignmentDto.rubricNameId) {
        assignment.rubricName = {
          id: createAssignmentDto.rubricNameId,
        } as RubricName;
      }

      assignment.assignmentClassification = {
        id: createAssignmentDto.assignmentClassificationId,
      } as AssignmentClassification;

      assignment.language = {
        id: this.languageContext.getID(),
      } as Language;

      assignment.classTopic = {
        id: createAssignmentDto.classTopicId,
      } as ClassTopic;

      // Inherit isSubscriptionProgram from parent class topic
      const classTopic = await queryRunner.manager.findOne(ClassTopic, {
        where: { id: createAssignmentDto.classTopicId },
        select: ['id', 'isSubscriptionProgram'],
      });
      assignment.isSubscriptionProgram =
        classTopic?.isSubscriptionProgram ?? false;

      const savedAssignment = await queryRunner.manager.save(
        Assignment,
        assignment,
      );

      // LA-920 - generate assignment status for the assignment
      const assignmentStatus = queryRunner.manager.create(AssignmentStatus, {
        user: { id: 999999999 },
        assignment: { id: savedAssignment.id },
        submissionStatusType: { id: SUBMISSION_STATUS_TYPE.NOT_STARTED },
        assignmentOverallStatusType: {
          id: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED,
        },
      });

      await queryRunner.manager.save(AssignmentStatus, assignmentStatus);

      // Handle document tags if they exist
      if (
        createAssignmentDto.documentTags &&
        createAssignmentDto.documentTags.length > 0
      ) {
        // Get all document tag types in one query
        const documentTagTypes = await this.documentTagTypeService.findByIds(
          createAssignmentDto.documentTags.map((tag) => tag.documentTagTypeId),
        );

        await Promise.all(
          createAssignmentDto.documentTags.map(async (tag, index) => {
            const tagType = documentTagTypes.find(
              (type) => Number(type.id) === Number(tag.documentTagTypeId),
            );

            if (!tagType) {
              throw new BadRequestException(
                `Document tag type ${tag.documentTagTypeId} not found`,
              );
            }

            let metaDataValue = tag.metaDataValue;

            if (
              Number(tagType.fieldType?.id) === DOCUMENT_TAG_FIELD_TYPE.IMAGE &&
              metaDataValue !== null &&
              metaDataValue !== undefined &&
              isNaN(Number(metaDataValue))
            ) {
              const fileKey = `documentTags[${Number(tag.documentTagTypeId)}]`;
              const file = files?.[fileKey]?.[0] as Express.Multer.File;

              if (!file) {
                throw new BadRequestException(
                  `File for tag ${index} not found`,
                );
              }

              const document = await this.documentService.uploadInternalFile(
                organization,
                file,
                {
                  published: true,
                  file: file,
                  title: file.originalname,
                },
                DOCUMENT_ACCESS_PERMISSION.PUBLIC,
                null,
                savedAssignment.id,
                null,
                queryRunner,
              );

              metaDataValue = String(document.id);
            }

            return await this.documentTagService.create(
              {
                ownerId: savedAssignment.id,
                documentTagTypeId: tag.documentTagTypeId,
                documentLinkIdTypeId: DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
                userId: this.userContext.getID(),
                metaDataValue: this.formatDocumentTagMetaDataValue(
                  metaDataValue,
                  tagType.fieldType?.id,
                ),
              },
              queryRunner,
            );
          }),
        );
      }

      if (files?.studentFiles && files.studentFiles.length > 0) {
        await Promise.all(
          files.studentFiles.map((file, index) =>
            this.documentService.uploadInternalFile(
              organization,
              file,
              {
                published: true,
                file: file,
                title: file.originalname,
                order: index,
                isDownloadable:
                  createAssignmentDto?.studentFilesFlags?.[index]
                    ?.isDownloadable !== undefined
                    ? createAssignmentDto.studentFilesFlags?.[index]
                        ?.isDownloadable
                    : true,
              },
              DOCUMENT_ACCESS_PERMISSION.STUDENT,
              DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
              savedAssignment.id,
              null,
              queryRunner,
            ),
          ),
        );
      }

      if (files?.coachFiles && files.coachFiles.length > 0) {
        await Promise.all(
          files.coachFiles.map((file, index) =>
            this.documentService.uploadInternalFile(
              organization,
              file,
              {
                published: true,
                file: file,
                title: file.originalname,
                order: index,
                isDownloadable:
                  createAssignmentDto?.coachFilesFlags?.[index]
                    ?.isDownloadable !== undefined
                    ? createAssignmentDto.coachFilesFlags?.[index]
                        ?.isDownloadable
                    : true,
              },
              DOCUMENT_ACCESS_PERMISSION.COACH,
              DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
              savedAssignment.id,
              null,
              queryRunner,
            ),
          ),
        );
      }

      await queryRunner.commitTransaction();

      const students = await this.userService.getUsersForClassTopic(
        savedAssignment.classTopic.id,
      );

      this.eventEmitter.emit('assignment.created', {
        assignment: savedAssignment,
        organization: organization,
        students: students,
      });

      return plainToInstance(AssignmentDto, savedAssignment, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();

      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async clone(
    organization: OrganizationDto,
    cloneAssignmentDto: CloneAssignmentDto,
  ): Promise<AssignmentDto> {
    const queryRunner =
      this.assignmentRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const assignment = await queryRunner.manager.findOne(Assignment, {
        where: { id: cloneAssignmentDto.assignmentId },
        relations: [
          'language',
          'classTopic',
          'assignmentType',
          'assignmentClassification',
          'picture',
          'readingDifficultyLevel',
          'rubricName',
          'assignmentEssayType',
          'assignmentJournalType',
          'assignmentWritingPromptType',
        ],
      });

      if (!assignment) {
        throw new NotFoundException(
          `Assignment with ID "${cloneAssignmentDto.assignmentId}" not found`,
        );
      }

      const newAssignment = new Assignment();

      Object.assign(newAssignment, assignment);

      newAssignment.id = undefined;
      newAssignment.createdAt = undefined;
      newAssignment.updatedAt = undefined;
      newAssignment.createdYear = undefined;
      newAssignment.createdWeek = undefined;
      newAssignment.lastSave = new Date();

      newAssignment.classTopic = {
        id: cloneAssignmentDto.classTopicId,
      } as ClassTopic;

      // Inherit isSubscriptionProgram from the new class topic
      const newClassTopic = await queryRunner.manager.findOne(ClassTopic, {
        where: { id: cloneAssignmentDto.classTopicId },
        select: ['id', 'isSubscriptionProgram'],
      });
      newAssignment.isSubscriptionProgram =
        newClassTopic?.isSubscriptionProgram ?? false;

      await queryRunner.manager.save(Assignment, newAssignment);

      // Get all document tags for the assignment
      const documentTags = await this.documentTagService.findAllByOwner(
        organization,
        assignment.id,
        DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
      );

      // Create new document tags for the new assignment
      await Promise.all(
        documentTags.map(async (documentTag) => {
          if (documentTag?.documentTagType?.id) {
            return await this.documentTagService.create(
              {
                ownerId: newAssignment.id,
                documentTagTypeId: documentTag.documentTagType.id,
                documentLinkIdTypeId: DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
                userId: this.userContext.getID(),
                metaDataValue: this.formatDocumentTagMetaDataValue(
                  documentTag.metaDataValue,
                  documentTag.documentTagType.fieldType.id,
                ),
              },
              queryRunner,
            );
          }
        }),
      );

      // Get all documents for the assignment
      const documentLinks =
        await this.documentService.findAllDocumentLinksByOwner(
          {
            documentLinkIdType: DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
            ownerId: assignment.id,
          },
          false,
        );

      // LA-931 - Copy document links to the new assignment - only with active files
      if (documentLinks.length > 0) {
        await Promise.all(
          documentLinks
            .filter(
              (documentLink: DocumentLink) =>
                documentLink.document && documentLink.documentLinkIdType,
            )
            .map(async (documentLink: DocumentLink) => {
              return await this.documentService.createDocumentLink(
                newAssignment.id,
                queryRunner,
                {
                  documentId: documentLink.document.id,
                  documentLinkIdTypeId: documentLink.documentLinkIdType.id,
                  title: documentLink.title,
                  ownerId: newAssignment.id,
                },
              );
            }),
        );
      }

      // Copy knowledge points
      await this.knowledgePointOwnerService.cloneKPOwners(
        organization,
        assignment.id,
        newAssignment.id,
        queryRunner,
      );

      await queryRunner.commitTransaction();

      const students = await this.userService.getUsersForClassTopic(
        assignment.classTopic.id,
      );

      this.eventEmitter.emit('assignment.created', {
        assignment: newAssignment,
        organization: organization,
        students: students,
      });

      return plainToInstance(AssignmentDto, newAssignment, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();

      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async adminUpdate(
    organization: OrganizationDto,
    id: number,
    updateAssignmentDto: UpdateAdminAssignmentDto,
    files?: {
      studentFiles?: Express.Multer.File[];
      coachFiles?: Express.Multer.File[];
    },
  ): Promise<AssignmentDto> {
    const assignmentEntity = await this.assignmentRepository.findOne({
      where: { id },
      relations: [
        'classTopic',
      ],
    });

    if (!assignmentEntity) {
      throw new NotFoundException(`Assignment with ID "${id}" not found`);
    }

    // start transaction
    const queryRunner =
      this.assignmentRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Reorder files
      if (updateAssignmentDto.reorderFiles) {
        await this.documentService.reorderDocuments(
          organization,
          +id,
          DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
          updateAssignmentDto.reorderFiles,
          queryRunner,
        );
      }

      // Remove files
      if (
        updateAssignmentDto.filesToRemove &&
        updateAssignmentDto.filesToRemove.length > 0
      ) {
        const documents = await this.documentService.getDocumentsForAssignment(
          organization,
          +id,
        );

        const documentsToRemoveIds = documents
          .filter((doc) => updateAssignmentDto.filesToRemove.includes(doc.id))
          .map((doc) => doc.id);

        await Promise.all(
          documentsToRemoveIds.map(async (documentId) => {
            const canRemove = await this.documentService.canBeRemoved(
              +id,
              DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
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

        delete updateAssignmentDto.filesToRemove;
      }

      if (files?.studentFiles && files.studentFiles.length > 0) {
        await Promise.all(
          files.studentFiles.map((file, index) =>
            this.documentService.uploadInternalFile(
              organization,
              file,
              {
                published: true,
                file: file,
                title: file.originalname,
                order: index,
                isDownloadable:
                  updateAssignmentDto?.studentFilesFlags?.[index]
                    ?.isDownloadable !== undefined
                    ? updateAssignmentDto.studentFilesFlags?.[index]
                        ?.isDownloadable
                    : true,
              },
              DOCUMENT_ACCESS_PERMISSION.STUDENT,
              DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
              assignmentEntity.id,
              null,
              queryRunner,
            ),
          ),
        );
      }

      if (files?.coachFiles && files.coachFiles.length > 0) {
        await Promise.all(
          files.coachFiles.map((file, index) =>
            this.documentService.uploadInternalFile(
              organization,
              file,
              {
                published: true,
                file: file,
                title: file.originalname,
                order: index,
                isDownloadable:
                  updateAssignmentDto?.coachFilesFlags?.[index]
                    ?.isDownloadable !== undefined
                    ? updateAssignmentDto.coachFilesFlags?.[index]
                        ?.isDownloadable
                    : true,
              },
              DOCUMENT_ACCESS_PERMISSION.COACH,
              DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
              assignmentEntity.id,
              null,
              queryRunner,
            ),
          ),
        );
      }

      // Handle document tags if they exist
      if (
        updateAssignmentDto.documentTags &&
        updateAssignmentDto.documentTags.length > 0
      ) {
        // Get all document tag types in one query
        const documentTagTypes = await this.documentTagTypeService.findByIds(
          updateAssignmentDto.documentTags.map((tag) => tag.documentTagTypeId),
        );

        // First get existing tags for this assignment
        const existingTags = await this.documentTagService.findAllByOwner(
          organization,
          assignmentEntity.id,
          DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
        );

        // Handle each tag in the update
        await Promise.all(
          updateAssignmentDto.documentTags.map(async (tag, index) => {
            const tagType = documentTagTypes.find(
              (type) => Number(type.id) === Number(tag.documentTagTypeId),
            );

            if (!tagType) {
              throw new BadRequestException(
                `Document tag type ${tag.documentTagTypeId} not found`,
              );
            }

            let metaDataValue = tag.metaDataValue;

            if (
              Number(tagType.fieldType?.id) === DOCUMENT_TAG_FIELD_TYPE.IMAGE &&
              metaDataValue !== null &&
              metaDataValue !== undefined &&
              isNaN(Number(metaDataValue))
            ) {
              const fileKey = `documentTags[${Number(tag.documentTagTypeId)}]`;
              const file = files?.[fileKey]?.[0] as Express.Multer.File;

              if (!file) {
                throw new BadRequestException(
                  `File for tag ${index} not found`,
                );
              }

              const document = await this.documentService.uploadInternalFile(
                organization,
                file,
                {
                  published: true,
                  file: file,
                  title: file.originalname,
                },
                DOCUMENT_ACCESS_PERMISSION.PUBLIC,
                null,
                assignmentEntity.id,
              );

              metaDataValue = String(document.id);
            }

            // Find matching existing tag if any
            const existingTag = existingTags.find(
              (et) =>
                Number(et.documentTagType.id) === Number(tag.documentTagTypeId),
            );

            if (existingTag) {
              // Update existing tag
              return await this.documentTagService.update(
                existingTag.id,
                {
                  metaDataValue: this.formatDocumentTagMetaDataValue(
                    metaDataValue,
                    tagType.fieldType?.id,
                  ),
                },
                queryRunner,
              );
            } else {
              // Create new tag
              return await this.documentTagService.create(
                {
                  ownerId: assignmentEntity.id,
                  documentTagTypeId: tag.documentTagTypeId,
                  documentLinkIdTypeId: DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
                  userId: this.userContext.getID(),
                  metaDataValue: this.formatDocumentTagMetaDataValue(
                    metaDataValue,
                    tagType.fieldType?.id,
                  ),
                },
                queryRunner,
              );
            }
          }),
        );
      }

      if (updateAssignmentDto.essayWordLimitMin !== undefined) {
        assignmentEntity.essayWordLimitMin =
          updateAssignmentDto.essayWordLimitMin;
      }

      if (updateAssignmentDto.essayWordLimitMax !== undefined) {
        assignmentEntity.essayWordLimitMax =
          updateAssignmentDto.essayWordLimitMax;
      }

      if (updateAssignmentDto.assignmentName) {
        assignmentEntity.assignmentName = updateAssignmentDto.assignmentName;
      }

      if (updateAssignmentDto.active !== undefined) {
        assignmentEntity.active = updateAssignmentDto.active;
      }

      if (updateAssignmentDto.isFree !== undefined) {
        assignmentEntity.isFree = updateAssignmentDto.isFree;
      }

      if (updateAssignmentDto.dueDate) {
        assignmentEntity.dueDate = updateAssignmentDto.dueDate;
      }

      if (updateAssignmentDto.assignmentInstructions) {
        assignmentEntity.assignmentInstructions =
          updateAssignmentDto.assignmentInstructions;
      }

      if (updateAssignmentDto.assignmentDescription) {
        assignmentEntity.assignmentDescription =
          updateAssignmentDto.assignmentDescription;
      }

      if (updateAssignmentDto.maxRounds) {
        assignmentEntity.maxRounds = updateAssignmentDto.maxRounds;
      }

      if (updateAssignmentDto.publishingAllowed) {
        assignmentEntity.publishingAllowed =
          updateAssignmentDto.publishingAllowed;
      }

      if (updateAssignmentDto.turnAroundTime) {
        assignmentEntity.turnAroundTime = updateAssignmentDto.turnAroundTime;
      }

      if (updateAssignmentDto.order) {
        assignmentEntity.order = updateAssignmentDto.order;
      }

      assignmentEntity.lastSave = new Date();

      if (updateAssignmentDto.assignmentEssayTypeId) {
        assignmentEntity.assignmentEssayType = {
          id: updateAssignmentDto.assignmentEssayTypeId,
        } as AssignmentEssayType;
      }

      if (updateAssignmentDto.assignmentJournalTypeId) {
        assignmentEntity.assignmentJournalType = {
          id: updateAssignmentDto.assignmentJournalTypeId,
        } as AssignmentJournalType;
      }

      if (updateAssignmentDto.assignmentWritingPromptTypeId) {
        assignmentEntity.assignmentWritingPromptType = {
          id: updateAssignmentDto.assignmentWritingPromptTypeId,
        } as AssignmentWritingPromptType;
      }

      if (updateAssignmentDto.assignmentTypeId) {
        assignmentEntity.assignmentType = {
          id: updateAssignmentDto.assignmentTypeId,
        } as AssignmentType;
      }

      if (updateAssignmentDto.readingDifficultyLevelId) {
        assignmentEntity.readingDifficultyLevel = {
          id: updateAssignmentDto.readingDifficultyLevelId,
        } as ReadingDifficultyLevel;
      }

      if (updateAssignmentDto.rubricNameId !== undefined) {
        assignmentEntity.rubricName = updateAssignmentDto.rubricNameId
          ? ({ id: updateAssignmentDto.rubricNameId } as RubricName)
          : null;
      }

      if (updateAssignmentDto.assignmentClassificationId) {
        assignmentEntity.assignmentClassification = {
          id: updateAssignmentDto.assignmentClassificationId,
        } as AssignmentClassification;
      }

      if (updateAssignmentDto.classTopicId) {
        assignmentEntity.classTopic = {
          id: updateAssignmentDto.classTopicId,
        } as ClassTopic;

        // Inherit isSubscriptionProgram from parent class topic
        const classTopic = await queryRunner.manager.findOne(ClassTopic, {
          where: { id: updateAssignmentDto.classTopicId },
          select: ['id', 'isSubscriptionProgram'],
        });
        assignmentEntity.isSubscriptionProgram =
          classTopic?.isSubscriptionProgram ?? false;
      } else {
        // Always inherit from current class topic to ensure consistency
        const currentClassTopic = await queryRunner.manager.findOne(
          ClassTopic,
          {
            where: { id: assignmentEntity.classTopic.id },
            select: ['id', 'isSubscriptionProgram'],
          },
        );
        if (currentClassTopic) {
          assignmentEntity.isSubscriptionProgram =
            currentClassTopic.isSubscriptionProgram ?? false;
        }
      }

      const savedAssignment = await queryRunner.manager.save(
        Assignment,
        assignmentEntity,
      );

      await queryRunner.commitTransaction();

      return plainToInstance(AssignmentDto, savedAssignment, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();

      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async remove(id: number): Promise<void> {
    await this.assignmentRepository.softDelete({
      id,
    });
  }

  async findAllForStudent(
    organization: OrganizationDto,
    pageOptionsDto: AssignmentSearchDto,
    filtered: boolean = true,
    classInstance?: ClassDto,
    classTopic?: ClassTopicDto,
  ): Promise<PageDto<AssignmentDto>> {
    const queryBuilder = this.getQueryBuilder(
      this.userContext.getID(true),
      USER_TYPE.STUDENT,
    );

    // Add where for the class and classTopic
    if (filtered) {
      queryBuilder
        .andWhere('classTopic.id = :classTopicId', {
          classTopicId: classTopic.id,
        })
        .andWhere('class.id = :classId', {
          classId: classInstance.id,
        });
    }

    // Note: Removed active filter - now showing all assignments regardless of active status

    // class and classTopic active = true
    queryBuilder.andWhere('class.active = :classActive', {
      classActive: true,
    });
    queryBuilder.andWhere('classTopic.active = :classTopicActive', {
      classTopicActive: true,
    });

    // Optimized: Use classInstance's isSubscriptionProgram field directly (already loaded)
    // This eliminates the expensive query that was previously used
    let isSubscriptionProgram = false;
    if (filtered && classInstance) {
      isSubscriptionProgram = classInstance.isSubscriptionProgram ?? false;
    }

    if (isSubscriptionProgram) {
      // For subscription programs, show all assignments (view access)
      // Content access will be checked when accessing individual assignments via canUserAccessAssignment
      // No need to filter by user_link - all assignments are visible for view access
    } else {
      // For bootcamp programs, filter by user_link (existing logic)
      // Make sure that user has access to the classTopic
      this.classTopicService.addUserAuthorizationForClassTopic(
        queryBuilder,
        this.userContext.getID(true),
        'assignment',
        'classTopicId',
      );

      // Make sure that user has access to the class
      this.classService.addUserAuthorizationForClass(
        queryBuilder,
        this.userContext.getID(true),
        'classTopic',
        'classId',
      );
    }

    // Search
    if (pageOptionsDto.search) {
      const searchTerm = pageOptionsDto.search.trim();
      queryBuilder.andWhere(
        'assignment.assignmentName ILIKE :search OR assignment.assignmentInstructions ILIKE :search OR assignment."assignmentDescription" ILIKE :search',
        {
          search: `%${searchTerm}%`,
        },
      );
    }
    if (pageOptionsDto.assignmentFrom) {
      queryBuilder.andWhere('assignment.createdAt >= :createdAtFrom', {
        createdAtFrom: pageOptionsDto.assignmentFrom,
      });
    }

    if (pageOptionsDto.assignmentTo) {
      queryBuilder.andWhere('assignment.createdAt <= :createdAtTo', {
        createdAtTo: pageOptionsDto.assignmentTo,
      });
    }

    if (pageOptionsDto.dueDateFrom) {
      queryBuilder.andWhere('assignment.dueDate >= :dueDateFrom', {
        dueDateFrom: pageOptionsDto.dueDateFrom,
      });
    }

    if (pageOptionsDto.dueDateTo) {
      queryBuilder.andWhere('assignment.dueDate <= :dueDateTo', {
        dueDateTo: pageOptionsDto.dueDateTo,
      });
    }

    if (
      (!Array.isArray(pageOptionsDto.assignmentStatus) &&
        pageOptionsDto.assignmentStatus) ||
      (Array.isArray(pageOptionsDto.assignmentStatus) &&
        pageOptionsDto.assignmentStatus.length > 0)
    ) {
      if (Array.isArray(pageOptionsDto.assignmentStatus)) {
        queryBuilder.andWhere(
          'assignmentStatus.assignmentOverallStatusTypeId IN (:...assignmentStatus)',
          {
            assignmentStatus: pageOptionsDto.assignmentStatus,
          },
        );
      }
    }

    if (pageOptionsDto.assignmentStatus === null) {
      queryBuilder.andWhere(
        'assignmentStatus.id IS NULL OR assignmentStatus.assignmentOverallStatusTypeId = :not_started',
        {
          not_started: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED,
        },
      );
    }

    if (pageOptionsDto.assignmentProgress) {
      if (Array.isArray(pageOptionsDto.assignmentProgress)) {
        queryBuilder.andWhere(
          'assignmentStatus.submissionStatusTypeId IN (:...assignmentProgress)',
          {
            assignmentProgress: pageOptionsDto.assignmentProgress,
          },
        );
      } else {
        queryBuilder.andWhere(
          'assignmentStatus.submissionStatusTypeId = :assignmentProgress',
          {
            assignmentProgress: pageOptionsDto.assignmentProgress,
          },
        );
      }
    }

    if (pageOptionsDto.assignmentType) {
      if (Array.isArray(pageOptionsDto.assignmentType)) {
        queryBuilder.andWhere(
          'assignment.assignmentTypeId IN (:...assignmentType)',
          {
            assignmentType: pageOptionsDto.assignmentType,
          },
        );
      } else {
        queryBuilder.andWhere('assignment.assignmentTypeId = :assignmentType', {
          assignmentType: pageOptionsDto.assignmentType,
        });
      }
    }

    // Add default order
    queryBuilder
      .orderBy(
        `assignment.${pageOptionsDto.sortType || ASSIGNMENT_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('assignment.assignmentName', pageOptionsDto.order)
      .addOrderBy('assignment.createdAt', pageOptionsDto.order);

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();

    const { entities: assignments, raw } =
      await queryBuilder.getRawAndEntities();

    const entities = await Promise.all(
      assignments.map(async (entity) => {
        const rawData = raw.find((r) => r.assignment_id === entity.id);

        if (!rawData) {
          this.logger.log('No raw data found for assignment: ' + entity.id);
        }

        const knowledgePointsGroups =
          await this.knowledgePointService.getKnowledgePoints(
            entity.id,
            rawData?.assignment_classTopicId,
            entity.classTopic?.class?.id,
            organization.id,
          );

        const relatedRubricName =
          await this.rubricNameService.findRubricNameByObjectType(
            RUBRIC_NAME_OBJECT_TYPE.ASSIGNMENT,
            entity.id,
          );

        const rubricTypes = relatedRubricName
          ? await this.rubricTypeService.findByRubricNameId(
              relatedRubricName.id,
            )
          : [];

        const documents = await this.documentService.getDocumentsForAssignment(
          organization,
          entity.id,
          this?.userContext?.getUserTypeId(),
        );

        const classDocuments = await this.documentService.getDocumentsForClass(
          organization,
          entity.classTopic?.class?.id,
          this?.userContext?.getUserTypeId(),
        );

        const bookmarkId = await this.bookmarkService.findOneForAssignment(
          this.userContext.getID(true),
          entity.id,
        );

        const classTopicDocuments =
          await this.documentService.getDocumentsForClassTopic(
            organization,
            entity.classTopic?.id,
            this?.userContext?.getUserTypeId(),
          );

        const coaches = await this.coachResolverService.getAssignmentCoaches(
          organization,
          entity.id,
          this.userContext.getID(true),
        );

        return {
          rubricTypes,
          knowledgePointsGroups,
          documents,
          classDocuments,
          classTopicDocuments,
          class: {
            id: entity.classTopic?.class?.id,
            className: entity.classTopic?.class?.className,
          },
          studentClassStatus: {
            id: rawData.studentClassStatus_id,
            classClosed: rawData.studentClassStatus_classClosed,
            averageGrade: rawData.studentClassStatus_averageGrade,
            studentProgress: {
              id: rawData.studentProgress_id,
              progress: rawData.studentProgress_progress,
              code: rawData.studentProgress_code,
            },
          },
          ...entity,
          coaches,
          bookmarkId,
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      AssignmentDto,
      plainToInstance(AssignmentDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllForStudentMenu(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    organization: OrganizationDto,
  ): Promise<AssignmentInMenuDto[]> {
    const userId = this.userContext.getID(true);

    const queryBuilder =
      this.assignmentRepository.createQueryBuilder('assignment');

    // Add class and classTopic to the query
    queryBuilder
      .innerJoin('assignment.classTopic', 'classTopic')
      .innerJoin('classTopic.class', 'class', 'class.id = classTopic.classId');

    queryBuilder.innerJoin(
      'assignment.assignmentStatus',
      'assignmentStatus',
      'assignmentStatus.assignmentId = assignment.id AND assignmentStatus.userId = :userId',
      { userId: userId || this.userContext.getID(true) },
    );

    // Get latest submission
    queryBuilder
      .leftJoin('assignmentStatus.latestSubmission', 'latestSubmission')
      .leftJoin(
        'latestSubmission.submissionType',
        'latestSubmissionSubmissionType',
      );

    // class and classTopic active = true
    queryBuilder.andWhere('class.active = :classActive', {
      classActive: true,
    });
    queryBuilder.andWhere('classTopic.active = :classTopicActive', {
      classTopicActive: true,
    });

    // Active = true
    queryBuilder.andWhere('assignment.active = :active', {
      active: true,
    });

    queryBuilder.select([
      'assignment.id',
      'assignment.assignmentName',
      'assignment.maxRounds',
      'assignment.createdAt',
      'latestSubmissionSubmissionType.round',
    ]);

    // Add default order
    queryBuilder
      .orderBy('assignment.assignmentName', 'DESC')
      .addOrderBy('assignment.createdAt', 'DESC');

    queryBuilder.skip(0).take(3);

    const { entities: assignments, raw } =
      await queryBuilder.getRawAndEntities();

    const assignmentsInMenu = assignments.map((assignment) => {
      const rawData = raw.find((r) => r.assignment_id === assignment.id);

      return {
        ...assignment,
        round: rawData.latestSubmissionSubmissionType_round,
      };
    });

    return plainToInstance(AssignmentInMenuDto, assignmentsInMenu, {
      excludeExtraneousValues: true,
    });
  }

  async findDetailsForStudent(
    organization: OrganizationDto,
    assignmentId: number,
  ): Promise<AssignmentDetailsDto> {
    // First, get the assignment to find its classId
    const assignmentWithClass = await this.assignmentRepository
      .createQueryBuilder('assignment')
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect('classTopic.class', 'class')
      .where('assignment.id = :assignmentId', { assignmentId })
      .getOne();

    if (!assignmentWithClass) {
      throw new NotFoundException(
        `Assignment with ID "${assignmentId}" not found`,
      );
    }

    // Optimized: Use assignment's isSubscriptionProgram column directly
    // No need for separate query - the column is already populated
    const isSubscriptionProgram = assignmentWithClass.isSubscriptionProgram ?? false;

    const queryBuilder =
      this.assignmentRepository.createQueryBuilder('assignment');

    queryBuilder.innerJoin('assignment.classTopic', 'classTopic');
    queryBuilder.addSelect(['classTopic.id']);
    queryBuilder.innerJoin('classTopic.class', 'class');
    queryBuilder.addSelect(['class.id', 'class.className']);
    queryBuilder
      .where('assignment.id = :assignmentId', {
        assignmentId,
      })
      .andWhere('class.active = :classActive', {
        classActive: true,
      })
      .andWhere('classTopic.active = :classTopicActive', {
        classTopicActive: true,
      });

    // Note: Removed active filter - now showing all assignments regardless of active status
    // The active status will be displayed in the UI for transparency

    if (isSubscriptionProgram) {
      // For subscription programs, show all assignments (view access)
      // Content access will be checked when accessing individual assignments via canUserAccessAssignment
      // No need to filter by user_link - all assignments are visible for view access
    } else {
      // For bootcamp programs, filter by user_link (existing logic)
      // Make sure that user has access to the classTopic
      this.classTopicService.addUserAuthorizationForClassTopic(
        queryBuilder,
        this.userContext.getID(true),
        'assignment',
        'classTopicId',
      );

      // Make sure that user has access to the class
      this.classService.addUserAuthorizationForClass(
        queryBuilder,
        this.userContext.getID(true),
        'classTopic',
        'classId',
      );
    }

    queryBuilder.take(1);

    const { entities: assignments, raw } =
      await queryBuilder.getRawAndEntities();

    if (!assignments.length) {
      throw new NotFoundException(
        `Assignment with ID "${assignmentId}" not found`,
      );
    }

    const assignment = assignments[0];
    const rawData = raw.find((r) => r.assignment_id === assignment.id);

    if (!rawData) {
      this.logger.log('No raw data found for assignment: ' + assignment.id);
    }

    const knowledgePointsGroups =
      await this.knowledgePointService.getKnowledgePoints(
        assignment.id,
        rawData?.assignment_classTopicId,
        assignment.classTopic?.class?.id,
        organization.id,
      );

    const relatedRubricName =
      await this.rubricNameService.findRubricNameByObjectType(
        RUBRIC_NAME_OBJECT_TYPE.ASSIGNMENT,
        assignment.id,
      );

    const rubricTypes = relatedRubricName
      ? await this.rubricTypeService.findByRubricNameId(relatedRubricName.id)
      : [];

    const documents = await this.documentService.getDocumentsForAssignment(
      organization,
      assignment.id,
      this?.userContext?.getUserTypeId(),
    );

    const classDocuments = await this.documentService.getDocumentsForClass(
      organization,
      assignment.classTopic?.class?.id,
      this?.userContext?.getUserTypeId(),
    );

    const classTopicDocuments =
      await this.documentService.getDocumentsForClassTopic(
        organization,
        assignment.classTopic?.id,
        this?.userContext?.getUserTypeId(),
      );

    const result = {
      id: assignment.id,
      assignmentName: assignment.assignmentName,
      classId: assignment.classTopic?.class?.id,
      classTopicId: assignment.classTopic?.id,
      assignmentInstructions: assignment.assignmentInstructions,
      assignmentDescription: assignment.assignmentDescription,
      dueDate: assignment.dueDate,
      isSubscriptionProgram: assignment.isSubscriptionProgram,
      rubricTypes,
      knowledgePointsGroups,
      documents,
      classDocuments,
      classTopicDocuments,
      // Include class info for breadcrumb navigation
      // Use assignmentWithClass which has full class data loaded via innerJoinAndSelect
      class: assignmentWithClass.classTopic?.class
        ? {
            id: assignmentWithClass.classTopic.class.id,
            className: assignmentWithClass.classTopic.class.className,
          }
        : undefined,
      // Include classTopic with full class data for breadcrumb navigation
      classTopic: assignmentWithClass.classTopic
        ? {
            ...assignmentWithClass.classTopic,
            class: assignmentWithClass.classTopic.class
          }
        : undefined,
    };
    return plainToInstance(AssignmentDetailsDto, result, {
      excludeExtraneousValues: true,
    });
  }

  async findAllForStudentV2(
    organization: OrganizationDto,
    pageOptionsDto: AssignmentSearchDto,
    filtered: boolean = true,
    classInstance?: ClassDto,
    classTopic?: ClassTopicDto,
  ): Promise<PageDto<AssignmentDto>> {
    const studentId = this.userContext.getID(true);

    const queryBuilder = this.getQueryBuilder(studentId, USER_TYPE.STUDENT);

    // Add where for the class and classTopic
    if (filtered) {
      queryBuilder
        .andWhere('classTopic.id = :classTopicId', {
          classTopicId: classTopic.id,
        })
        .andWhere('class.id = :classId', {
          classId: classInstance.id,
        });
    }

    // class and classTopic active = true
    queryBuilder.andWhere('class.active = :classActive', {
      classActive: true,
    });
    queryBuilder.andWhere('classTopic.active = :classTopicActive', {
      classTopicActive: true,
    });
    // assignment active = true
    queryBuilder.andWhere('assignment.active = :assignmentActive', {
      assignmentActive: true,
    });

    // Optimized: Use classInstance's isSubscriptionProgram field directly (already loaded)
    // This eliminates the expensive JOIN query that was previously used
    let isSubscriptionProgram = false;
    if (filtered && classInstance) {
      isSubscriptionProgram = classInstance.isSubscriptionProgram ?? false;
    }

    if (isSubscriptionProgram) {
      // For subscription programs, show all assignments (view access)
      // Content access will be checked when accessing individual assignments via canUserAccessAssignment
      // No need to filter by user_link - all assignments are visible for view access
    } else {
      // For bootcamp programs, filter by user_link (existing logic)
      // Make sure that user has access to the classTopic
      this.classTopicService.addUserAuthorizationForClassTopic(
        queryBuilder,
        this.userContext.getID(true),
        'assignment',
        'classTopicId',
      );

      // Make sure that user has access to the class
      this.classService.addUserAuthorizationForClass(
        queryBuilder,
        this.userContext.getID(true),
        'classTopic',
        'classId',
      );
    }

    // Search
    if (pageOptionsDto.search) {
      const searchTerm = pageOptionsDto.search.trim();
      queryBuilder.andWhere(
        '(assignment.assignmentName ILIKE :search OR assignment.assignmentInstructions ILIKE :search OR assignment."assignmentDescription" ILIKE :search)',
        {
          search: `%${searchTerm}%`,
        },
      );
    }

    if (pageOptionsDto.assignmentFrom) {
      queryBuilder.andWhere('assignment.createdAt >= :createdAtFrom', {
        createdAtFrom: pageOptionsDto.assignmentFrom,
      });
    }

    if (pageOptionsDto.assignmentTo) {
      queryBuilder.andWhere('assignment.createdAt <= :createdAtTo', {
        createdAtTo: pageOptionsDto.assignmentTo,
      });
    }

    if (pageOptionsDto.dueDateFrom) {
      queryBuilder.andWhere('assignment.dueDate >= :dueDateFrom', {
        dueDateFrom: pageOptionsDto.dueDateFrom,
      });
    }

    if (pageOptionsDto.dueDateTo) {
      queryBuilder.andWhere('assignment.dueDate <= :dueDateTo', {
        dueDateTo: pageOptionsDto.dueDateTo,
      });
    }

    if (
      (!Array.isArray(pageOptionsDto.assignmentStatus) &&
        pageOptionsDto.assignmentStatus) ||
      (Array.isArray(pageOptionsDto.assignmentStatus) &&
        pageOptionsDto.assignmentStatus.length > 0)
    ) {
      if (Array.isArray(pageOptionsDto.assignmentStatus)) {
        // For subscription programs, include assignments without status (null) in the filter
        // This allows unsubscribed users to see assignments even if they don't have status records
        if (isSubscriptionProgram) {
          queryBuilder.andWhere(
            '(assignmentStatus.id IS NULL OR assignmentStatus.assignmentOverallStatusTypeId IN (:...assignmentStatus))',
            {
              assignmentStatus: pageOptionsDto.assignmentStatus,
            },
          );
        } else {
          queryBuilder.andWhere(
            'assignmentStatus.assignmentOverallStatusTypeId IN (:...assignmentStatus)',
            {
              assignmentStatus: pageOptionsDto.assignmentStatus,
            },
          );
        }
      }
    }

    if (pageOptionsDto.assignmentStatus === null) {
      queryBuilder.andWhere(
        'assignmentStatus.id IS NULL OR assignmentStatus.assignmentOverallStatusTypeId = :not_started',
        {
          not_started: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED,
        },
      );
    }

    if (pageOptionsDto.assignmentProgress) {
      if (Array.isArray(pageOptionsDto.assignmentProgress)) {
        // For subscription programs, include assignments without status (null) in the filter
        if (isSubscriptionProgram) {
          queryBuilder.andWhere(
            '(assignmentStatus.id IS NULL OR assignmentStatus.submissionStatusTypeId IN (:...assignmentProgress))',
            {
              assignmentProgress: pageOptionsDto.assignmentProgress,
            },
          );
        } else {
          queryBuilder.andWhere(
            'assignmentStatus.submissionStatusTypeId IN (:...assignmentProgress)',
            {
              assignmentProgress: pageOptionsDto.assignmentProgress,
            },
          );
        }
      } else {
        // For subscription programs, include assignments without status (null) in the filter
        if (isSubscriptionProgram) {
          queryBuilder.andWhere(
            '(assignmentStatus.id IS NULL OR assignmentStatus.submissionStatusTypeId = :assignmentProgress)',
            {
              assignmentProgress: pageOptionsDto.assignmentProgress,
            },
          );
        } else {
          queryBuilder.andWhere(
            'assignmentStatus.submissionStatusTypeId = :assignmentProgress',
            {
              assignmentProgress: pageOptionsDto.assignmentProgress,
            },
          );
        }
      }
    }

    if (pageOptionsDto.assignmentType) {
      if (Array.isArray(pageOptionsDto.assignmentType)) {
        queryBuilder.andWhere(
          'assignment.assignmentTypeId IN (:...assignmentType)',
          {
            assignmentType: pageOptionsDto.assignmentType,
          },
        );
      } else {
        queryBuilder.andWhere('assignment.assignmentTypeId = :assignmentType', {
          assignmentType: pageOptionsDto.assignmentType,
        });
      }
    }

    // Add coach-related joins directly to the query builder
    // These replace the separate coachResolverService.getAssignmentCoaches calls
    queryBuilder
      .leftJoin('class.coach', 'classCoach')
      .addSelect([
        'classCoach.id',
        'classCoach.firstName',
        'classCoach.lastName',
        'classCoach.fullUserName',
        'classCoach.suffix',
      ])
      .leftJoin('classTopic.coach', 'lessonCoach')
      .addSelect([
        'lessonCoach.id',
        'lessonCoach.firstName',
        'lessonCoach.lastName',
        'lessonCoach.fullUserName',
        'lessonCoach.suffix',
      ])
      .leftJoin(
        'user_class_coach',
        'userClassCoach',
        'userClassCoach.classId = class.id AND userClassCoach.organizationId = :organizationId AND userClassCoach.userId = :studentId',
        {
          organizationId: organization.id,
          studentId: studentId,
        },
      )
      .leftJoin('userClassCoach.coach', 'studentClassCoach')
      .addSelect([
        'studentClassCoach.id',
        'studentClassCoach.firstName',
        'studentClassCoach.lastName',
        'studentClassCoach.fullUserName',
        'studentClassCoach.suffix',
      ])
      .leftJoin(
        'user_link',
        'userCoachLink',
        'userCoachLink.fromId = :studentId AND userCoachLink.userLinkTypeId = :userCoachLinkType AND userCoachLink.userLinkStatusId = :userLinkStatusId',
        {
          studentId: studentId,
          userCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          userLinkStatusId: USER_LINK_STATUS.ACTIVE,
        },
      )
      .leftJoin('user', 'userCoach', 'userCoach.id = userCoachLink.toId')
      .addSelect([
        'userCoach.id',
        'userCoach.firstName',
        'userCoach.lastName',
        'userCoach.fullUserName',
        'userCoach.suffix',
      ]);

    // Add default order
    queryBuilder
      .orderBy(
        `assignment.${pageOptionsDto.sortType || ASSIGNMENT_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('assignment.assignmentName', pageOptionsDto.order)
      .addOrderBy('assignment.createdAt', pageOptionsDto.order);

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();

    // Debug logging for subscription programs
    if (isSubscriptionProgram && filtered) {
      this.logger.log(
        `[Subscription Program] Found ${itemCount} assignments for class ${classInstance.id}, topic ${classTopic.id}`,
      );
    }

    const { entities: assignments, raw } =
      await queryBuilder.getRawAndEntities();

    // Debug logging for subscription programs
    if (isSubscriptionProgram && filtered) {
      this.logger.log(
        `[Subscription Program] Retrieved ${assignments.length} assignment entities for class ${classInstance.id}, topic ${classTopic.id}`,
      );
    }

    // Create a map for efficient raw data lookup
    const rawDataMap = raw.reduce((map, item) => {
      map[item.assignment_id] = item;
      return map;
    }, {});

    const entities = await Promise.all(
      assignments.map(async (entity) => {
        const rawData = rawDataMap[entity.id];

        if (!rawData) {
          this.logger.log('No raw data found for assignment: ' + entity.id);
        }

        // Replace the coach resolver call with direct parsing of the raw data
        const coaches = {
          studentClassCoach: this.parseCoachFromRaw(
            rawData,
            'studentClassCoach',
          ),
          classCoach: this.parseCoachFromRaw(rawData, 'classCoach'),
          lessonCoach: this.parseCoachFromRaw(rawData, 'lessonCoach'),
          userCoach: this.parseCoachFromRaw(rawData, 'userCoach'),
        };

        // Apply the same priority logic as in the coach resolver
        if (coaches.studentClassCoach?.value) {
          coaches.studentClassCoach.isEffective = true;
        } else if (coaches.classCoach?.value) {
          coaches.classCoach.isEffective = true;
        } else if (coaches.lessonCoach?.value) {
          coaches.lessonCoach.isEffective = true;
        } else if (coaches.userCoach?.value) {
          coaches.userCoach.isEffective = true;
        }

        const bookmarkId = await this.bookmarkService.findOneForAssignment(
          this.userContext.getID(true),
          entity.id,
        );

        return {
          class: {
            id: entity.classTopic?.class?.id,
            className: entity.classTopic?.class?.className,
          },
          studentClassStatus: {
            id: rawData.studentClassStatus_id,
            classClosed: rawData.studentClassStatus_classClosed,
            averageGrade: rawData.studentClassStatus_averageGrade,
            studentProgress: {
              id: rawData.studentProgress_id,
              progress: rawData.studentProgress_progress,
              code: rawData.studentProgress_code,
            },
          },
          ...entity,
          coaches,
          bookmarkId,
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      AssignmentDto,
      plainToInstance(AssignmentDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  // Modified method to match parseCoachWithLabelFromResult
  private parseCoachFromRaw(rawData, sourceKey: string) {
    // Generate the coach object first (which can be null)
    const coach = rawData?.[`${sourceKey}_id`]
      ? {
          id: rawData[`${sourceKey}_id`],
          firstName: rawData[`${sourceKey}_firstName`],
          lastName: rawData[`${sourceKey}_lastName`],
          fullUserName: rawData[`${sourceKey}_fullUserName`],
          suffix: rawData[`${sourceKey}_suffix`] || '',
        }
      : null;

    // Return an object with label and value, where value is the coach object
    return {
      label: this.getCoachLabel(sourceKey),
      value: coach,
      isEffective: false, // Initialize as false, will be set appropriately later
    };
  }

  // This matches the coach resolver's getCoachLabel method
  private getCoachLabel(coachType: string): string {
    const labels = {
      studentClassCoach: 'Student Class Coach',
      classCoach: 'Class Coach',
      userCoach: 'Student Coach',
      lessonCoach: 'Lesson Coach',
    };

    return labels[coachType] || coachType;
  }

  async findAllForStudentGroupDaily(
    organization: OrganizationDto,
    dueDateFrom: string,
    dueDateTo: string,
    filtered: boolean = true,
    classInstance?: ClassDto,
    classTopic?: ClassTopicDto,
  ): Promise<AssignmentsByDateDto[]> {
    const assignmentsInDateRange = await this.findAllForStudentV2(
      organization,
      { dueDateFrom, dueDateTo, skip: 0, take: 100 },
      filtered,
      classInstance,
      classTopic,
    );

    const assignmentsByDate: AssignmentsByDateDto[] =
      assignmentsInDateRange?.data?.reduce((acc, assignment) => {
        const date = assignment.dueDate.toISOString().split('T')[0];
        const existingDateIndex = acc.findIndex((item) => item.date === date);
        if (existingDateIndex !== -1) {
          acc[existingDateIndex].assignments.push(
            plainToInstance(AssignmentsByDateAssignmentDto, assignment, {
              excludeExtraneousValues: true,
            }),
          );
        } else {
          acc.push({
            date,
            assignments: [
              plainToInstance(AssignmentsByDateAssignmentDto, assignment, {
                excludeExtraneousValues: true,
              }),
            ],
          });
        }
        return acc;
      }, []);

    return assignmentsByDate;
  }

  async findAllForCoach(
    organization: OrganizationDto,
    pageOptionsDto: AssignmentSearchDto,
    filtered: boolean = true,
    classInstance?: ClassDto,
    classTopic?: ClassTopicDto,
  ): Promise<PageDto<AssignmentDto>> {
    const coachAssignmentsStatusesIds =
      await this.getCoachAssignmentStatusesIds(pageOptionsDto);

    const queryBuilder =
      this.assignmentStatusRepository.createQueryBuilder('assignmentStatus');

    queryBuilder
      .innerJoinAndSelect('assignmentStatus.assignment', 'assignment')
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect(
        'classTopic.class',
        'class',
        'class.id = classTopic.classId',
      )
      .innerJoinAndSelect(
        'classTopic.topic',
        'topic',
        'topic.id = classTopic.topicId',
      );

    // Note: Removed active filter - now showing all assignments regardless of active status

    // Add assignment type, status and classification
    queryBuilder
      .innerJoinAndSelect('assignment.assignmentType', 'assignmentType')
      .innerJoinAndSelect(
        'assignment.assignmentClassification',
        'assignmentClassification',
      );

    queryBuilder.innerJoinAndSelect('assignmentStatus.user', 'user');

    queryBuilder
      .leftJoinAndSelect(
        'assignmentStatus.latestSubmission',
        'assignmentStatusLatestSubmission',
      )
      .leftJoinAndSelect(
        'assignmentStatus.latestFeedback',
        'assignmentStatusLatestFeedback',
      );

    // Picture
    queryBuilder.leftJoinAndSelect('assignment.picture', 'picture');

    // Reading difficulty level
    queryBuilder.leftJoinAndSelect(
      'assignment.readingDifficultyLevel',
      'readingDifficultyLevel',
    );

    // Rubric name
    queryBuilder.leftJoinAndSelect('assignment.rubricName', 'rubricName');

    // Add assignmentOverallStatusType
    queryBuilder.innerJoinAndSelect(
      'assignmentStatus.assignmentOverallStatusType',
      'assignmentOverallStatusType',
    );

    // Add submissionStatusType
    queryBuilder.innerJoinAndSelect(
      'assignmentStatus.submissionStatusType',
      'submissionStatusType',
    );

    // Add custom join to the student class status entity based on the classTopic and user
    queryBuilder.leftJoinAndSelect(
      'student_class_status',
      'studentClassStatus',
      'studentClassStatus.class = classTopic.class AND studentClassStatus.userId = user.id',
    );

    // Get student progress based on the studentClassStatus
    queryBuilder.leftJoinAndSelect(
      'student_progress',
      'studentProgress',
      'studentProgress.id = studentClassStatus.studentProgressId',
    );

    // Get latest submission
    queryBuilder
      .leftJoinAndSelect(
        'assignmentStatus.latestSubmission',
        'latestSubmission',
      )
      .leftJoinAndSelect(
        'latestSubmission.submissionStatusType',
        'latestSubmissionSubmissionStatusType',
      )
      .leftJoinAndSelect(
        'latestSubmission.submissionType',
        'latestSubmissionSubmissionType',
      )
      .leftJoinAndSelect(
        'latestSubmissionSubmissionType.submissionTypeUsageType',
        'latestSubmissionSubmissionTypeUsageType',
      )
      .leftJoinAndSelect('latestSubmission.student', 'latestSubmissionStudent');

    // Get latest feedback
    queryBuilder
      .leftJoinAndSelect('assignmentStatus.latestFeedback', 'latestFeedback')
      .leftJoinAndSelect(
        'latestFeedback.submissionStatusType',
        'latestFeedbackSubmissionStatusType',
      )
      .leftJoinAndSelect(
        'latestFeedback.submissionType',
        'latestFeedbackSubmissionType',
      )
      .leftJoinAndSelect(
        'latestFeedbackSubmissionType.submissionTypeUsageType',
        'latestFeedbackSubmissionTypeUsageType',
      )
      .leftJoinAndSelect('latestFeedback.student', 'latestFeedbackStudent');

    // Add where for the class and classTopic
    if (filtered) {
      queryBuilder
        .andWhere('classTopic.id = :classTopicId', {
          classTopicId: classTopic.id,
        })
        .andWhere('class.id = :classId', {
          classId: classInstance.id,
        });
    }

    if (pageOptionsDto.classTopic) {
      queryBuilder.andWhere('classTopic.id IN (:...classTopic)', {
        classTopic: pageOptionsDto.classTopic,
      });
    }

    // Search
    if (pageOptionsDto.search) {
      const searchTerm = pageOptionsDto.search.trim();
      queryBuilder.andWhere(
        '(assignment.assignmentName ILIKE :search OR assignment.assignmentInstructions ILIKE :search OR assignment."assignmentDescription" ILIKE :search)',
        {
          search: `%${searchTerm}%`,
        },
      );
    }

    if (pageOptionsDto.assignmentFrom) {
      queryBuilder.andWhere('assignment.createdAt >= :createdAtFrom', {
        createdAtFrom: pageOptionsDto.assignmentFrom,
      });
    }

    if (pageOptionsDto.assignmentTo) {
      queryBuilder.andWhere('assignment.createdAt <= :createdAtTo', {
        createdAtTo: pageOptionsDto.assignmentTo,
      });
    }

    if (pageOptionsDto.dueDateFrom) {
      queryBuilder.andWhere('assignment.dueDate >= :dueDateFrom', {
        dueDateFrom: pageOptionsDto.dueDateFrom,
      });
    }

    if (pageOptionsDto.dueDateTo) {
      queryBuilder.andWhere('assignment.dueDate <= :dueDateTo', {
        dueDateTo: pageOptionsDto.dueDateTo,
      });
    }

    if (pageOptionsDto.feedbackDateFrom) {
      queryBuilder.andWhere(
        'latestSubmission.feedbackDue >= :feedbackDateFrom',
        {
          feedbackDateFrom: pageOptionsDto.feedbackDateFrom,
        },
      );
    }

    if (pageOptionsDto.feedbackDateTo) {
      queryBuilder.andWhere('latestSubmission.feedbackDue <= :feedbackDateTo', {
        feedbackDateTo: pageOptionsDto.feedbackDateTo,
      });
    }

    if (pageOptionsDto.dueDateWeek) {
      queryBuilder.andWhere('assignment.dueDateWeek IN (:...dueDateWeek)', {
        dueDateWeek: pageOptionsDto.dueDateWeek,
      });
    }

    if (pageOptionsDto.student) {
      queryBuilder.andWhere('user.id IN (:...student)', {
        student: pageOptionsDto.student,
      });
    }

    if (
      (Array.isArray(pageOptionsDto.assignmentStatus) === false &&
        pageOptionsDto.assignmentStatus) ||
      (Array.isArray(pageOptionsDto.assignmentStatus) &&
        pageOptionsDto.assignmentStatus.length > 0)
    ) {
      if (Array.isArray(pageOptionsDto.assignmentStatus)) {
        queryBuilder.andWhere(
          'assignmentStatus.assignmentOverallStatusTypeId IN (:...assignmentStatus)',
          {
            assignmentStatus: pageOptionsDto.assignmentStatus,
          },
        );
      } else {
        queryBuilder.andWhere(
          'assignmentStatus.assignmentOverallStatusTypeId = :assignmentStatus',
          {
            assignmentStatus: pageOptionsDto.assignmentStatus,
          },
        );
      }
    } else {
      queryBuilder.andWhere(
        'assignmentStatus.assignmentOverallStatusTypeId != :assignmentStatus',
        {
          assignmentStatus: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED,
        },
      );
    }

    if (pageOptionsDto.assignmentProgress) {
      if (Array.isArray(pageOptionsDto.assignmentProgress)) {
        queryBuilder.andWhere(
          'assignmentStatus.submissionStatusTypeId IN (:...assignmentProgress)',
          {
            assignmentProgress: pageOptionsDto.assignmentProgress,
          },
        );
      } else {
        queryBuilder.andWhere(
          'assignmentStatus.submissionStatusTypeId = :assignmentProgress',
          {
            assignmentProgress: pageOptionsDto.assignmentProgress,
          },
        );
      }
    }

    if (pageOptionsDto.assignmentType) {
      if (Array.isArray(pageOptionsDto.assignmentType)) {
        queryBuilder.andWhere(
          'assignment.assignmentTypeId IN (:...assignmentType)',
          {
            assignmentType: pageOptionsDto.assignmentType,
          },
        );
      } else {
        queryBuilder.andWhere('assignment.assignmentTypeId = :assignmentType', {
          assignmentType: pageOptionsDto.assignmentType,
        });
      }
    }

    queryBuilder.andWhere('assignmentStatus.id IN (:...ids)', {
      ids:
        coachAssignmentsStatusesIds.length > 0
          ? coachAssignmentsStatusesIds
          : [0],
    });

    // Add default order
    queryBuilder
      .orderBy(
        `assignment.${pageOptionsDto.sortType || ASSIGNMENT_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('assignment.assignmentName', pageOptionsDto.order)
      .addOrderBy('assignment.createdAt', pageOptionsDto.order);

    queryBuilder.addSelect(['class.id', 'class.className']);
    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities: assignments, raw } =
      await queryBuilder.getRawAndEntities();

    const entities = await Promise.all(
      assignments.map(async (entity, index) => {
        const rawData = raw[index];
        const knowledgePointsGroups =
          await this.knowledgePointService.getKnowledgePoints(
            rawData?.assignment_id,
            rawData?.assignment_classTopicId,
            entity.assignment.classTopic?.class?.id,
            organization.id,
          );

        const relatedRubricName =
          await this.rubricNameService.findRubricNameByObjectType(
            RUBRIC_NAME_OBJECT_TYPE.ASSIGNMENT,
            entity.assignment.id,
          );
        const rubricTypes = relatedRubricName
          ? await this.rubricTypeService.findByRubricNameId(
              relatedRubricName.id,
            )
          : [];

        const bookmarkId = await this.bookmarkService.findOneForAssignment(
          this.userContext.getID(),
          entity.assignment.id,
        );

        const documents = await this.documentService.getDocumentsForAssignment(
          organization,
          entity.assignment.id,
          this?.userContext?.getUserTypeId(),
        );

        const classDocuments = await this.documentService.getDocumentsForClass(
          organization,
          entity.assignment.classTopic?.class?.id,
          this?.userContext?.getUserTypeId(),
        );

        const classTopicDocuments =
          await this.documentService.getDocumentsForClassTopic(
            organization,
            entity.assignment.classTopic?.id,
            this?.userContext?.getUserTypeId(),
          );

        return {
          ...entity.assignment,
          rubricTypes,
          knowledgePointsGroups,
          documents,
          classDocuments,
          classTopicDocuments,
          studentSubmissionCount: Math.max(
            Number(entity?.latestSubmission?.submissionType?.round) || 0,
            Number(entity?.latestFeedback?.submissionType?.round) || 0,
          ),
          class: {
            id: entity.assignment.classTopic?.class?.id,
            className: entity.assignment.classTopic?.class?.className,
          },
          studentClassStatus: {
            id: rawData.studentClassStatus_id,
            classClosed: rawData.studentClassStatus_classClosed,
            averageGrade: rawData.studentClassStatus_averageGrade,
            studentProgress: {
              id: rawData.studentProgress_id,
              progress: rawData.studentProgress_progress,
              code: rawData.studentProgress_code,
            },
          },
          assignmentStatus: {
            ...entity,
          },
          bookmarkId,
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      AssignmentDto,
      plainToInstance(AssignmentDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllForCoachDistinct(
    organization: OrganizationDto,
    pageOptionsDto,
    classInstance?: ClassDto,
    classTopic?: ClassTopicDto,
  ): Promise<PageDto<AssignmentDto>> {
    const queryBuilder = await this.assignmentRepository
      .createQueryBuilder('assignment')
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect('assignment.assignmentType', 'assignmentType')
      .innerJoin('classTopic.class', 'class')

      // Join to students who have access to these assignments
      .innerJoin(
        'user_link',
        'studentClassLink',
        'studentClassLink.toId = class.id AND studentClassLink.userLinkTypeId = :studentClassLinkType AND studentClassLink.userLinkStatusId = :activeLinkStatus',
        {
          studentClassLinkType: USER_LINK_TYPE.STUDENT_CLASS,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
        },
      )
      .innerJoin(
        'user_link',
        'studentClassTopicLink',
        'studentClassTopicLink.fromId = studentClassLink.fromId AND studentClassTopicLink.toId = classTopic.id AND studentClassTopicLink.userLinkTypeId = :studentClassTopicLinkType AND studentClassTopicLink.userLinkStatusId = :activeLinkStatus',
        {
          studentClassTopicLinkType: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
        },
      )

      // 1. Student-class coach relationships (highest priority)
      .leftJoin(
        'user_class_coach',
        'studentClassCoach',
        'studentClassCoach.userId = studentClassLink.fromId AND studentClassCoach.classId = class.id',
      )

      // 2. Class coach (second priority)
      // 3. Topic coach (third priority)

      // 4. Direct student-coach links (lowest priority)
      .leftJoin(
        'user_link',
        'directLink',
        'directLink.fromId = studentClassLink.fromId AND directLink.userLinkTypeId = :studentCoachLinkType AND directLink.userLinkStatusId = :activeLinkStatus AND (directLink.expirationDate IS NULL OR directLink.expirationDate >= :now)',
        {
          studentCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
          now: new Date(),
        },
      );

    // Add where clause for organization
    queryBuilder.where('classTopic.organizationId = :organization', {
      organization: organization.id,
    });

    queryBuilder.setParameter('coachId', this.userContext.getID());

    // Add hierarchical filtering to find only assignments where this coach is the effective coach
    queryBuilder.andWhere(
      new Brackets((qb) => {
        // Priority 1: Student-class coach exists
        qb.where('studentClassCoach.coachId = :coachId');

        // Priority 2: Class coach (only if no student-class coach)
        qb.orWhere('studentClassCoach.id IS NULL AND class.coachId = :coachId');

        // Priority 3: Topic coach (only if no student-class coach and no class coach)
        qb.orWhere(
          'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId = :coachId',
        );

        // Priority 4: Direct student-coach link (only if no other coach relationship exists)
        qb.orWhere(
          'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId IS NULL AND directLink.toId = :coachId',
        );
      }),
    );

    // Add where for the class and classTopic if provided
    if (classTopic) {
      queryBuilder.andWhere('classTopic.id = :classTopicId', {
        classTopicId: classTopic.id,
      });
    }

    if (classInstance) {
      queryBuilder.andWhere('class.id = :classId', {
        classId: classInstance.id,
      });
    }

    queryBuilder.addSelect(['class.id', 'class.className']);

    // Apply ordering
    queryBuilder
      .orderBy(
        `assignment.${pageOptionsDto.sortType || ASSIGNMENT_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('assignment.assignmentName', pageOptionsDto.order)
      .addOrderBy('assignment.createdAt', pageOptionsDto.order);

    // Apply pagination
    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    // Use distinct to avoid duplicates from multiple students having the same coach
    queryBuilder.distinct(true);

    const itemCount = await queryBuilder.getCount();

    const { entities: assignments } = await queryBuilder.getRawAndEntities();

    const entities = await Promise.all(
      assignments.map(async (entity) => {
        const documents = await this.documentService.getDocumentsForAssignment(
          organization,
          entity.id,
          this?.userContext?.getUserTypeId(),
        );

        return {
          ...entity,
          documents,
          class: {
            id: entity.classTopic?.class?.id,
            className: entity.classTopic?.class?.className,
          },
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      AssignmentDto,
      plainToInstance(AssignmentDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllForCoachGroupDaily(
    organization: OrganizationDto,
    dueDateFrom: string,
    dueDateTo: string,
    filtered: boolean = true,
    classInstance?: ClassDto,
    classTopic?: ClassTopicDto,
  ): Promise<AssignmentsByDateDto[]> {
    const assignmentsInDateRange = await this.findAllForCoach(
      organization,
      {
        feedbackDateFrom: dueDateFrom,
        feedbackDateTo: dueDateTo,
        skip: 0,
        take: 100,
      },
      filtered,
      classInstance,
      classTopic,
    );

    const assignmentsByDate: AssignmentsByDateDto[] =
      assignmentsInDateRange?.data?.reduce((acc, assignment) => {
        const date = assignment.assignmentStatus.latestSubmission.feedbackDue
          .toISOString()
          .split('T')[0];
        const existingDateIndex = acc.findIndex((item) => item.date === date);
        if (existingDateIndex !== -1) {
          acc[existingDateIndex].assignments.push(
            plainToInstance(AssignmentsByDateAssignmentDto, assignment, {
              excludeExtraneousValues: true,
            }),
          );
        } else {
          acc.push({
            date,
            assignments: [
              plainToInstance(AssignmentsByDateAssignmentDto, assignment, {
                excludeExtraneousValues: true,
              }),
            ],
          });
        }
        return acc;
      }, []);

    return assignmentsByDate;
  }

  async findAllForFilters(
    organization: OrganizationDto,
    pageOptionsDto: FilterAssignmentsDto,
  ): Promise<PageDto<AssignmentDto>> {
    if (!pageOptionsDto) {
      pageOptionsDto = {
        take: 10000,
        skip: 0,
        order: Order.ASC,
      } as PageOptionsDto;
    }

    const queryBuilder = this.assignmentRepository
      .createQueryBuilder('assignment')
      .leftJoinAndSelect('assignment.classTopic', 'classTopic')
      .leftJoinAndSelect('classTopic.class', 'class');

    queryBuilder
      .where('classTopic.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere('assignment.languageId = :lang', {
        lang: this.languageContext.getID(),
      });

    queryBuilder.addOrderBy('assignment.createdAt', pageOptionsDto.order);

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('assignment.assignmentName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    if (pageOptionsDto.classId) {
      queryBuilder.andWhere('class.id = :classId', {
        classId: pageOptionsDto.classId,
      });
    }

    if (pageOptionsDto.lessonId) {
      queryBuilder.andWhere('classTopic.id = :lessonId', {
        lessonId: pageOptionsDto.lessonId,
      });
    }

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      AssignmentDto,
      plainToInstance(AssignmentDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async markAsComplete(
    assignment: AssignmentDto,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    classInstance?: ClassDto,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    classTopic?: ClassTopicDto,
  ): Promise<AssignmentDto> {
    return this.update(assignment, {
      lastSave: new Date(),
      overallSubmissionStatusType: SUBMISSION_STATUS_TYPE.COMPLETE,
      assignmentOverallStatusType: ASSIGNMENT_OVERALL_STATUS_TYPE.COMPLETED,
    });
  }

  async update(
    assignment: AssignmentDto,
    updateAssignmentDto: UpdateAssignmentDto,
    queryRunner?: QueryRunner,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    classInstance?: ClassDto,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    classTopic?: ClassTopicDto,
  ): Promise<AssignmentDto> {
    if (!assignment) {
      throw new NotFoundException(`Assignment not found`);
    }

    // Check if transaction is already being managed externally
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.assignmentRepository.manager.connection.createQueryRunner(
          'master',
        );

      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      // Update main assignment fields
      await queryRunner.manager.update(Assignment, assignment.id, {
        lastSave: updateAssignmentDto.lastSave,
      });

      // Update assignment overall status type
      if (updateAssignmentDto.assignmentOverallStatusType) {
        await this.assignmentStatusService.updateStatus(
          queryRunner,
          assignment,
          {
            assignmentOverallStatusType:
              updateAssignmentDto.assignmentOverallStatusType,
          },
        );
      }

      // Update overall submission status type
      if (updateAssignmentDto.overallSubmissionStatusType) {
        await this.assignmentStatusService.updateSubmissionStatus(
          queryRunner,
          assignment,
          {
            submissionStatusType:
              updateAssignmentDto.overallSubmissionStatusType,
          },
        );
      }

      // Update nested AssignmentStatus if provided
      if (
        updateAssignmentDto.latestSubmission ||
        updateAssignmentDto.latestFeedback
      ) {
        const { latestSubmission, latestFeedback } = updateAssignmentDto;
        let assignmentStatus: AssignmentStatus;

        // Update existing assignment status
        if (assignment.assignmentStatus) {
          const updateResult = await queryRunner.manager.update(
            AssignmentStatus,
            assignment.assignmentStatus.id,
            {
              latestSubmission: updateAssignmentDto.latestSubmission
                ? { id: latestSubmission }
                : undefined,
              latestFeedback: updateAssignmentDto.latestFeedback
                ? { id: latestFeedback }
                : undefined,
            },
          );

          assignmentStatus = updateResult.raw;
        } else {
          // TODO: Replace with create Assignment Status method when available
          // Create new assignment status
          const newStatus = queryRunner.manager.create(AssignmentStatus, {
            latestSubmission: updateAssignmentDto.latestSubmission
              ? { id: latestSubmission }
              : undefined,
            latestFeedback: updateAssignmentDto.latestFeedback
              ? { id: latestFeedback }
              : undefined,
          });

          // Save the new status within the transaction
          assignmentStatus = await queryRunner.manager.save(newStatus);

          // Update the assignment with the new status within the transaction
          await queryRunner.manager.update(Assignment, assignment.id, {
            assignmentStatus: assignmentStatus,
          });
        }
      }

      // Commit the transaction
      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      // Fetch the updated assignment with its relations
      const updatedAssignment = await this.assignmentRepository.findOne({
        where: { id: assignment.id },
        relations: [
          'assignmentStatus',
          'assignmentStatus.latestSubmission',
          'assignmentStatus.latestFeedback',
        ],
      });

      if (!updatedAssignment) {
        throw new NotFoundException(
          `Assignment with ID "${assignment.id}" not found`,
        );
      }

      return plainToInstance(AssignmentDto, updatedAssignment, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw error;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  getQueryBuilder(
    userId?: number,
    userType?: USER_TYPE,
    studentId?: number,
    opts?: { includeLatest?: boolean },
  ): SelectQueryBuilder<Assignment> {
    const queryBuilder =
      this.assignmentRepository.createQueryBuilder('assignment');

    // Add class and classTopic to the query
    queryBuilder
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect(
        'classTopic.class',
        'class',
        'class.id = classTopic.classId',
      )
      .innerJoinAndSelect(
        'classTopic.topic',
        'topic',
        'topic.id = classTopic.topicId',
      );

    // Add assignment type, status and classification
    queryBuilder
      .innerJoinAndSelect('assignment.assignmentType', 'assignmentType')
      .innerJoinAndSelect(
        'assignment.assignmentClassification',
        'assignmentClassification',
      );

    if (
      Number(userType) === USER_TYPE.STUDENT ||
      [USER_TYPE.PARENT, USER_TYPE.GUARDIAN].includes(Number(userType))
    ) {
      // Use leftJoin for assignmentStatus to allow assignments without status records
      // This is needed for subscription classes where unsubscribed users can view assignments
      queryBuilder.leftJoinAndSelect(
        'assignment.assignmentStatus',
        'assignmentStatus',
        'assignmentStatus.assignmentId = assignment.id AND assignmentStatus.userId = :userId',
        { userId: userId || this.userContext.getID(true) },
      );

      // Add custom join to the student class status entity based on the classTopic and user
      queryBuilder.leftJoinAndSelect(
        'student_class_status',
        'studentClassStatus',
        'studentClassStatus.class = classTopic.class AND studentClassStatus.userId = :userId',
        { userId: userId || this.userContext.getID(true) },
      );
    }

    if (Number(userType) === USER_TYPE.COACH) {
      if (!studentId) {
        throw new BadRequestException('Query param studentId is required');
      }

      queryBuilder.innerJoinAndSelect(
        'assignment.assignmentStatus',
        'assignmentStatus',
        'assignmentStatus.assignmentId = assignment.id AND assignmentStatus.userId = :studentId',
        { studentId },
      );

      // Add custom join to the student class status entity based on the classTopic and user
      queryBuilder.leftJoinAndSelect(
        'student_class_status',
        'studentClassStatus',
        'studentClassStatus.class = classTopic.class AND studentClassStatus.userId = :userId',
        { userId: studentId },
      );
    }

    // For admin users, we need to join assignmentStatus but without user-specific filtering
    if (
      [
        USER_TYPE.ADMINISTRATOR,
        USER_TYPE.SUPER_ADMINISTRATOR,
        USER_TYPE.LETTERLY_ADMINISTRATOR,
        USER_TYPE.MASTER_COACH,
        USER_TYPE.TEACHER,
      ].includes(Number(userType))
    ) {
      // Add assignmentStatus join for admin users; scope to studentId when provided for determinism
      if (studentId) {
        queryBuilder.leftJoinAndSelect(
          'assignment.assignmentStatus',
          'assignmentStatus',
          'assignmentStatus.assignmentId = assignment.id AND assignmentStatus.userId = :adminStudentId',
          { adminStudentId: studentId },
        );
      } else {
        queryBuilder.leftJoinAndSelect(
          'assignment.assignmentStatus',
          'assignmentStatus',
        );
      }

      // Add studentClassStatus join for admin users - this is also needed for later queries
      // If studentId is provided, filter by that student, otherwise get all student class statuses
      if (studentId) {
        queryBuilder.leftJoinAndSelect(
          'student_class_status',
          'studentClassStatus',
          'studentClassStatus.class = classTopic.class AND studentClassStatus.userId = :adminStudentId',
          { adminStudentId: studentId },
        );
      } else {
        queryBuilder.leftJoinAndSelect(
          'student_class_status',
          'studentClassStatus',
          'studentClassStatus.class = classTopic.class',
        );
      }
    }

    if (
      Number(userType) !== USER_TYPE.ADMINISTRATOR &&
      Number(userType) !== USER_TYPE.SUPER_ADMINISTRATOR &&
      Number(userType) !== USER_TYPE.LETTERLY_ADMINISTRATOR
    ) {
      queryBuilder
        .leftJoinAndSelect(
          'assignmentStatus.latestSubmission',
          'assignmentStatusLatestSubmission',
        )
        .leftJoinAndSelect(
          'assignmentStatus.latestFeedback',
          'assignmentStatusLatestFeedback',
        );
    } else if (opts?.includeLatest) {
      // For admin contexts, include latestSubmission/latestFeedback only when requested
      queryBuilder
        .leftJoinAndSelect(
          'assignmentStatus.latestSubmission',
          'assignmentStatusLatestSubmission',
        )
        .leftJoinAndSelect(
          'assignmentStatus.latestFeedback',
          'assignmentStatusLatestFeedback',
        );
    }

    // Picture
    queryBuilder.leftJoinAndSelect('assignment.picture', 'picture');

    // Reading difficulty level
    queryBuilder.leftJoinAndSelect(
      'assignment.readingDifficultyLevel',
      'readingDifficultyLevel',
    );

    // Rubric name
    queryBuilder.leftJoinAndSelect('assignment.rubricName', 'rubricName');

    // Add assignmentOverallStatusType - use leftJoin for students to allow null assignmentStatus
    // This is needed for subscription classes where unsubscribed users can view assignments
    if (
      Number(userType) === USER_TYPE.STUDENT ||
      [USER_TYPE.PARENT, USER_TYPE.GUARDIAN].includes(Number(userType))
    ) {
      queryBuilder.leftJoinAndSelect(
        'assignmentStatus.assignmentOverallStatusType',
        'assignmentOverallStatusType',
      );

      // Add submissionStatusType - use leftJoin for students to allow null assignmentStatus
      queryBuilder.leftJoinAndSelect(
        'assignmentStatus.submissionStatusType',
        'submissionStatusType',
      );
    } else {
      // For other user types, use innerJoin (existing behavior)
      queryBuilder.innerJoinAndSelect(
        'assignmentStatus.assignmentOverallStatusType',
        'assignmentOverallStatusType',
      );

      queryBuilder.innerJoinAndSelect(
        'assignmentStatus.submissionStatusType',
        'submissionStatusType',
      );
    }

    // Get student progress based on the studentClassStatus
    queryBuilder.leftJoinAndSelect(
      'student_progress',
      'studentProgress',
      'studentProgress.id = studentClassStatus.studentProgressId',
    );

    // Get latest submission
    queryBuilder
      .leftJoinAndSelect(
        'assignmentStatus.latestSubmission',
        'latestSubmission',
      )
      .leftJoinAndSelect(
        'latestSubmission.submissionStatusType',
        'latestSubmissionSubmissionStatusType',
      )
      .leftJoinAndSelect(
        'latestSubmission.submissionType',
        'latestSubmissionSubmissionType',
      )
      .leftJoinAndSelect(
        'latestSubmissionSubmissionType.submissionTypeUsageType',
        'latestSubmissionSubmissionTypeUsageType',
      )
      .leftJoinAndSelect('latestSubmission.student', 'latestSubmissionStudent');

    // Get latest feedback
    queryBuilder
      .leftJoinAndSelect('assignmentStatus.latestFeedback', 'latestFeedback')
      .leftJoinAndSelect(
        'latestFeedback.submissionStatusType',
        'latestFeedbackSubmissionStatusType',
      )
      .leftJoinAndSelect(
        'latestFeedback.submissionType',
        'latestFeedbackSubmissionType',
      )
      .leftJoinAndSelect(
        'latestFeedbackSubmissionType.submissionTypeUsageType',
        'latestFeedbackSubmissionTypeUsageType',
      )
      .leftJoinAndSelect('latestFeedback.student', 'latestFeedbackStudent');

    // Note: Removed active filters - now showing all assignments regardless of active status
    // The active status will be displayed in the UI for transparency

    return queryBuilder;
  }

  async getCoachAssignmentStatusesIds(
    pageOptionsDto: AssignmentSearchDto,
  ): Promise<number[]> {
    try {
      const coachId = this.userContext.getID();

      // Build the hierarchical query with proper coach assignment priority
      const hierarchicalAssignmentsQuery = this.assignmentStatusRepository
        .createQueryBuilder('assignmentStatus')
        .select('DISTINCT assignmentStatus.id')
        .innerJoin('assignmentStatus.assignment', 'assignment')
        .innerJoin('assignment.classTopic', 'classTopic')
        .innerJoin('classTopic.class', 'class')
        .innerJoin('assignmentStatus.user', 'student')
        // Join with user_class_coach to check for specific student-class-coach assignments
        .leftJoin(
          'user_class_coach',
          'userClassCoach',
          'userClassCoach.userId = student.id AND userClassCoach.classId = class.id AND userClassCoach.deletedAt IS NULL',
        )
        // Join with user_link to check for general student-coach relationships
        .leftJoin(
          'user_link',
          'userLink',
          'userLink.fromId = student.id AND userLink.userLinkTypeId = :userLinkTypeId AND userLink.userLinkStatusId = :userLinkStatusId',
          {
            userLinkTypeId: USER_LINK_TYPE.STUDENT_COACH,
            userLinkStatusId: USER_LINK_STATUS.ACTIVE,
          },
        )
        .where(
          // Priority order:
          // 1. Student-Class Coach (from user_class_coach table)
          '(' +
            '(userClassCoach.coachId = :coachId) OR ' +
            // 2. Class Coach (if no specific student-class coach)
            '(userClassCoach.coachId IS NULL AND class.coachId = :coachId) OR ' +
            // 3. Lesson/ClassTopic Coach (if no class coach)
            '(userClassCoach.coachId IS NULL AND class.coachId IS NULL AND classTopic.coachId = :coachId) OR ' +
            // 4. User-assigned coach from user_link (if no class or lesson coach)
            '(userClassCoach.coachId IS NULL AND class.coachId IS NULL AND classTopic.coachId IS NULL AND userLink.toId = :coachId)' +
            ')',
          {
            coachId: coachId,
          },
        );

      // Apply assignment status filters
      if (
        (Array.isArray(pageOptionsDto.assignmentStatus) === false &&
          pageOptionsDto.assignmentStatus) ||
        (Array.isArray(pageOptionsDto.assignmentStatus) &&
          pageOptionsDto.assignmentStatus.length > 0)
      ) {
        if (Array.isArray(pageOptionsDto.assignmentStatus)) {
          hierarchicalAssignmentsQuery.andWhere(
            'assignmentStatus.assignmentOverallStatusTypeId IN (:...assignmentStatus)',
            {
              assignmentStatus: pageOptionsDto.assignmentStatus,
            },
          );
        } else {
          hierarchicalAssignmentsQuery.andWhere(
            'assignmentStatus.assignmentOverallStatusTypeId = :assignmentStatus',
            {
              assignmentStatus: pageOptionsDto.assignmentStatus,
            },
          );
        }
      } else {
        hierarchicalAssignmentsQuery.andWhere(
          'assignmentStatus.assignmentOverallStatusTypeId != :notStartedStatus',
          {
            notStartedStatus: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED,
          },
        );
      }

      // Apply additional filters if provided
      if (pageOptionsDto.classTopic) {
        hierarchicalAssignmentsQuery.andWhere(
          'classTopic.id IN (:...classTopic)',
          {
            classTopic: pageOptionsDto.classTopic,
          },
        );
      }

      // Execute query and get the IDs
      const assignmentStatusIds =
        await hierarchicalAssignmentsQuery.getRawMany();
      return assignmentStatusIds.map((result) => Number(result.id));
    } catch (error) {
      throw error;
    }
  }

  async canUserAccessAssignment(
    organization: OrganizationDto,
    ownerId: number,
    assignmentId: number,
    typeId?: number,
  ): Promise<void> {
    return;
    const assignment = await this.assignmentRepository
      .createQueryBuilder('assignment')

      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect(
        'classTopic.class',
        'class',
        'class.id = classTopic.classId',
      )
      .innerJoinAndSelect(
        'classTopic.topic',
        'topic',
        'topic.id = classTopic.topicId',
      )
      .leftJoinAndSelect(
        'classTopic.coach',
        'coach',
        'coach.id = classTopic.coachId',
      )

      .where('assignment.id = :assignmentId', { assignmentId })
      .getOne();

    // Coach check
    if (
      Number(typeId || this.userContext.getUserTypeId()) === USER_TYPE.COACH
    ) {
      if (Number(assignment.classTopic.coach?.id) !== this.userContext.getID()) {
        throw new ForbiddenException(
          'User is not allowed to perform this action (#5)',
        );
      }

      // @TODO: Should a coach assigned to a student have access to all of the student's files?
    }

    // Student check
    if (
      Number(typeId || this.userContext.getUserTypeId()) === USER_TYPE.STUDENT
    ) {
      // If assignment is free, allow access without subscription check
      if (assignment.isFree) {
        return;
      }

      await this.classTopicService.canUserAccessClassTopic(
        organization,
        ownerId,
        assignment.classTopic.id,
      );
    }
  }

  async uploadAssignmentDocuments(
    organization: OrganizationDto,
    assignmentId: number,
    files: Express.Multer.File[],
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    uploadAssignmentDocumentDto: UploadAssetDocumentsDto,
  ): Promise<DocumentDto[]> {
    let documents = [];

    if (files && files.length > 0) {
      documents = await Promise.all(
        files.map(async (file, index) => {
          this.documentService.validateFileContent(file);

          return await this.documentService.uploadInternalFile(
            organization,
            file,
            {
              file,
              title: file.originalname,
              published: true,
              order: index,
              documentAccessPermissionId: DOCUMENT_ACCESS_PERMISSION.STUDENT,
            },
            DOCUMENT_ACCESS_PERMISSION.STUDENT,
            DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
            assignmentId,
          );
        }),
      );
    }

    return plainToInstance(DocumentDto, documents, {
      excludeExtraneousValues: true,
    });
  }

  async reset(
    assignment: AssignmentDto,
    classInstance?: ClassDto,
    classTopic?: ClassTopicDto,
    studentId?: number,
  ): Promise<AssignmentDto> {
    const queryRunner =
      this.assignmentRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Update assignment status
      // Direct repository operation to update assignment status
      await queryRunner.manager.update(
        AssignmentStatus,
        {
          assignment: { id: assignment.id },
          ...(studentId && { user: { id: studentId } }),
        },
        {
          assignmentOverallStatusType: {
            id: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED,
          },
          submissionStatusType: {
            id: SUBMISSION_STATUS_TYPE.NOT_STARTED,
          },
          latestSubmission: null,
          latestFeedback: null,
        },
      );

      // Remove all feedback knowledge points
      await queryRunner.manager.delete(FeedbackKnowledgePoint, {
        assignment: { id: assignment.id },
      });

      // Remove all feedback grades
      const submissionIdsQuery = queryRunner.manager
        .getRepository(Submission)
        .createQueryBuilder('submission')
        .select('submission.id')
        .where('submission.assignmentId = :assignmentId', {
          assignmentId: assignment.id,
        });

      if (studentId) {
        submissionIdsQuery.andWhere('submission."studentId" = :studentId', {
          studentId,
        });
      }

      const submissionIds = await submissionIdsQuery.getMany();

      await queryRunner.manager.delete(FeedbackGrade, {
        submission: {
          id: In(submissionIds.map((submission) => submission.id)),
        },
      });

      // Remove all submissions and feedback
      await queryRunner.manager.delete(Submission, {
        assignment: { id: assignment.id },
        ...(studentId && { student: { id: studentId } }),
      });

      if (submissionIds.length > 0) {
        // If assignment type is Recording, we need to remove the video from the assignment
        if (
          Number(assignment.assignmentType.id) === Number(ASSIGNMENT_TYPE.RECORDING)
        ) {
          await queryRunner.manager.delete(SubmissionVideo, {
            submission: {
              id: In(submissionIds.map((submission) => submission.id)),
            },
          });
        }

        // Remove all email of events of submissions
        const emailIdsQuery = queryRunner.manager
          .getRepository(Email)
          .createQueryBuilder('email')
          .select('email.id')
          .innerJoin('email.event', 'event')
          .innerJoin('event.eventRecordType', 'eventRecordType')
          .where('event.relatedRecordId IN (:...submissionIds)', {
            submissionIds: submissionIds.map((submission) => submission.id),
          })
          .andWhere('eventRecordType.id IN (:...eventRecordTypeIds)', {
            eventRecordTypeIds: [
              EVENT_RECORD_TYPE.SUBMISSION.NEW_RECORD,
              EVENT_RECORD_TYPE.SUBMISSION.UPDATE_RECORD,
              EVENT_RECORD_TYPE.SUBMISSION.DELETE_RECORD,
              EVENT_RECORD_TYPE.SUBMISSION.TIMER_EXPIRE_36_H,
              EVENT_RECORD_TYPE.SUBMISSION.TIMER_EXPIRE_48_H,
            ],
          });

        const emailIds = await emailIdsQuery.getMany();

        await queryRunner.manager.delete(Email, {
          id: In(emailIds.map((email) => email.id)),
        });

        // Remove all events of submissions
        await queryRunner.manager.delete(Event, {
          relatedRecordId: In(submissionIds.map((submission) => submission.id)),
          eventRecordType: {
            id: EVENT_RECORD_TYPE.SUBMISSION.NEW_RECORD,
          },
        });
      }

      await queryRunner.commitTransaction();

      return assignment;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  searchQueryForAssignments(
    userId: number,
    userTypeId: number,
    organizationId: number,
    langId?: number,
  ): SelectQueryBuilder<Assignment> {
    const assignmentsQueryBuilder = this.assignmentRepository
      .createQueryBuilder('assignment')
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect(
        'classTopic.class',
        'class',
        'class.id = classTopic.classId',
      )
      .innerJoinAndSelect(
        'classTopic.topic',
        'topic',
        'topic.id = classTopic.topicId',
      )
      .where('class.organizationId = :organizationId', { organizationId })
      .andWhere('classTopic.organizationId = :organizationId', {
        organizationId,
      });

    if (langId) {
      assignmentsQueryBuilder.andWhere('assignment.languageId = :langId', {
        langId,
      });
    }

    if (Number(userTypeId) === USER_TYPE.COACH) {
      assignmentsQueryBuilder.where(
        '("class"."coachId" IS NOT NULL AND "class"."coachId" = :coachId) OR ("classTopic"."coachId" IS NOT NULL AND "classTopic"."coachId" = :coachId)',
        {
          coachId: userId,
        },
      );
    }

    if (
      Number(userTypeId) === USER_TYPE.STUDENT ||
      [USER_TYPE.PARENT, USER_TYPE.GUARDIAN].includes(Number(userTypeId))
    ) {
      assignmentsQueryBuilder
        .innerJoin(
          'user_link',
          'user_link_class_topic',
          'classTopic.id = user_link_class_topic.toId',
        )
        .innerJoin(
          'user_link_class_topic.userLinkType',
          'user_link_class_topic_type',
        )
        .innerJoin(
          'user_link_class_topic.userLinkObjectType',
          'user_link_class_topic_object_type',
        )
        .innerJoin(
          'user_link_class_topic.userLinkStatus',
          'user_link_class_topic_status',
        )
        .where('user_link_class_topic.fromId = :userId', { userId })
        .andWhere('user_link_class_topic_type.id = :classTopiclinkType', {
          classTopiclinkType: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
        })
        .andWhere(
          'user_link_class_topic_object_type.code = :classTopiclinkObjectType',
          {
            classTopiclinkObjectType: USER_LINK_OBJECT_TYPE.CLASSTOPIC,
          },
        )
        .andWhere('user_link_class_topic_status.id = :classTopiclinkStatus', {
          classTopiclinkStatus: USER_LINK_STATUS.ACTIVE,
        });
    }

    return assignmentsQueryBuilder;
  }

  async findIdsLinkedToClassTopicIds(
    classTopicIds: number[],
  ): Promise<number[]> {
    const queryBuilder = this.assignmentRepository
      .createQueryBuilder('assignment')
      .select('assignment.id', 'id')
      .where('assignment.classTopicId IN (:...classTopicIds)', {
        classTopicIds: classTopicIds.length ? classTopicIds : [null],
      });

    const assignmentIds = await queryBuilder.getRawMany();

    if (assignmentIds.length === 0) {
      return [];
    }

    return assignmentIds.map((row) => Number(row.id));
  }

  async suspendUserFromAssignment(
    organization: OrganizationDto,
    studentId: number,
    assignmentId: number,
  ): Promise<boolean> {
    await this.assignmentStatusRepository.delete({
      assignment: { id: assignmentId },
      user: { id: studentId },
    });

    return true;
  }

  async assignmentExists(assignmentId: number): Promise<boolean> {
    const queryRunner =
      this.assignmentRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();

    try {
      return await queryRunner.manager.exists(Assignment, {
        where: {
          id: assignmentId,
        },
      });
    } catch (error) {
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  private formatDocumentTagMetaDataValue(
    metaDataValue: any,
    fieldTypeId: number,
  ): string {
    switch (Number(fieldTypeId)) {
      case DOCUMENT_TAG_FIELD_TYPE.SELECT:
        return metaDataValue?.label;
      default:
        return metaDataValue;
    }
  }

  async findAllDataForCoachDynamicFilters(
    organization: OrganizationDto,
    pageOptionsDto: AssignmentSearchDto,
    searchObject?: 'USER' | 'LESSON' | 'WEEK_NUMBER',
  ): Promise<PageDto<AssignmentDto>> {
    const coachAssignmentsStatusesIds =
      await this.getCoachAssignmentStatusesIds(pageOptionsDto);

    const queryBuilder =
      this.assignmentStatusRepository.createQueryBuilder('assignmentStatus');

    queryBuilder
      .innerJoinAndSelect('assignmentStatus.assignment', 'assignment')
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoin('classTopic.class', 'class', 'class.id = classTopic.classId')
      .innerJoin('classTopic.topic', 'topic', 'topic.id = classTopic.topicId');

    // Add assignment type, status and classification
    queryBuilder
      .innerJoinAndSelect('assignment.assignmentType', 'assignmentType')
      .innerJoinAndSelect(
        'assignment.assignmentClassification',
        'assignmentClassification',
      );

    queryBuilder.innerJoinAndSelect('assignmentStatus.user', 'user');

    queryBuilder
      .leftJoinAndSelect(
        'assignmentStatus.latestSubmission',
        'assignmentStatusLatestSubmission',
      )
      .leftJoinAndSelect(
        'assignmentStatus.latestFeedback',
        'assignmentStatusLatestFeedback',
      );

    // Add submissionStatusType
    queryBuilder.innerJoinAndSelect(
      'assignmentStatus.submissionStatusType',
      'submissionStatusType',
    );

    // Add custom join to the student class status entity based on the classTopic and user
    queryBuilder.leftJoinAndSelect(
      'student_class_status',
      'studentClassStatus',
      'studentClassStatus.class = classTopic.class AND studentClassStatus.userId = user.id',
    );

    // Get student progress based on the studentClassStatus
    queryBuilder.leftJoinAndSelect(
      'student_progress',
      'studentProgress',
      'studentProgress.id = studentClassStatus.studentProgressId',
    );

    // Get latest submission
    queryBuilder
      .leftJoinAndSelect(
        'assignmentStatus.latestSubmission',
        'latestSubmission',
      )
      .leftJoinAndSelect(
        'latestSubmission.submissionStatusType',
        'latestSubmissionSubmissionStatusType',
      )
      .leftJoinAndSelect(
        'latestSubmission.submissionType',
        'latestSubmissionSubmissionType',
      )
      .leftJoinAndSelect(
        'latestSubmissionSubmissionType.submissionTypeUsageType',
        'latestSubmissionSubmissionTypeUsageType',
      )
      .leftJoinAndSelect('latestSubmission.student', 'latestSubmissionStudent');

    // Get latest feedback
    queryBuilder
      .leftJoinAndSelect('assignmentStatus.latestFeedback', 'latestFeedback')
      .leftJoinAndSelect(
        'latestFeedback.submissionStatusType',
        'latestFeedbackSubmissionStatusType',
      )
      .leftJoinAndSelect(
        'latestFeedback.submissionType',
        'latestFeedbackSubmissionType',
      )
      .leftJoinAndSelect(
        'latestFeedbackSubmissionType.submissionTypeUsageType',
        'latestFeedbackSubmissionTypeUsageType',
      )
      .leftJoinAndSelect('latestFeedback.student', 'latestFeedbackStudent');

    // Search
    if (pageOptionsDto.search) {
      const searchTerm = pageOptionsDto.search.trim();

      if (searchObject === 'USER') {
        queryBuilder.andWhere(
          '(user.firstName ILIKE :search OR user.lastName ILIKE :search OR user.fullUserName ILIKE :search OR user.middleName ILIKE :search)',
          {
            search: `%${searchTerm}%`,
          },
        );
      } else if (searchObject === 'LESSON') {
        queryBuilder.andWhere(
          '(classTopic.title ILIKE :search OR classTopic.description ILIKE :search)',
          {
            search: `%${searchTerm}%`,
          },
        );
      } else if (searchObject === 'WEEK_NUMBER') {
        queryBuilder.andWhere('(assignment.dueDateWeek = :search)', {
          search: Number(pageOptionsDto.search),
        });
      } else {
        // Enhanced default search - includes more fields and better matching
        queryBuilder.andWhere(
          '(assignment.assignmentName ILIKE :search OR assignment.assignmentInstructions ILIKE :search OR assignment."assignmentDescription" ILIKE :search OR assignmentType.assignmentType ILIKE :search OR assignmentType.code ILIKE :search OR class.className ILIKE :search OR topic.topicName ILIKE :search OR classTopic.title ILIKE :search OR classTopic.description ILIKE :search OR user.firstName ILIKE :search OR user.lastName ILIKE :search OR user.fullUserName ILIKE :search OR user.middleName ILIKE :search)',
          { search: `%${searchTerm}%` },
        );
      }
    }

    queryBuilder.andWhere('assignmentStatus.id IN (:...ids)', {
      ids:
        coachAssignmentsStatusesIds.length > 0
          ? coachAssignmentsStatusesIds
          : [0],
    });

    // Add default order
    queryBuilder
      .orderBy(
        `assignment.${pageOptionsDto.sortType || ASSIGNMENT_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('assignment.assignmentName', pageOptionsDto.order)
      .addOrderBy('assignment.createdAt', pageOptionsDto.order);

    queryBuilder.addSelect(['class.id', 'class.className']);
    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities: assignments, raw } =
      await queryBuilder.getRawAndEntities();

    const entities = await Promise.all(
      assignments.map(async (entity, index) => {
        const rawData = raw[index];

        return {
          ...entity.assignment,
          class: {
            id: entity.assignment.classTopic?.class?.id,
            className: entity.assignment.classTopic?.class?.className,
          },
          studentClassStatus: {
            id: rawData.studentClassStatus_id,
            classClosed: rawData.studentClassStatus_classClosed,
            averageGrade: rawData.studentClassStatus_averageGrade,
            studentProgress: {
              id: rawData.studentProgress_id,
              progress: rawData.studentProgress_progress,
              code: rawData.studentProgress_code,
            },
          },
          assignmentStatus: {
            ...entity,
          },
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      AssignmentDto,
      plainToInstance(AssignmentDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async getAssignmentsCount(organization?: OrganizationDto): Promise<number> {
    if (organization) {
      return await this.assignmentRepository.count({
        where: { classTopic: { organization: { id: organization.id } } },
        relations: ['classTopic'],
      });
    }

    return await this.assignmentRepository.count();
  }

  async findAllForAdminCoachView(
    organization: OrganizationDto,
    pageOptionsDto: AssignmentSearchDto,
  ): Promise<PageDto<AssignmentDto>> {
    // Similar to findAllForCoach but modified for admin access
    const queryBuilder =
      this.assignmentStatusRepository.createQueryBuilder('assignmentStatus');

    queryBuilder
      .innerJoinAndSelect('assignmentStatus.assignment', 'assignment')
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect(
        'classTopic.class',
        'class',
        'class.id = classTopic.classId',
      )
      .innerJoinAndSelect(
        'classTopic.topic',
        'topic',
        'topic.id = classTopic.topicId',
      )
      // Add coach information for admin coach view
      .leftJoinAndSelect('class.coach', 'classCoach')
      .leftJoinAndSelect('classTopic.coach', 'topicCoach');

    // Add assignment type, status and classification
    queryBuilder
      .innerJoinAndSelect('assignment.assignmentType', 'assignmentType')
      .innerJoinAndSelect(
        'assignment.assignmentClassification',
        'assignmentClassification',
      );

    queryBuilder.innerJoinAndSelect('assignmentStatus.user', 'user');

    queryBuilder
      .leftJoinAndSelect(
        'assignmentStatus.latestSubmission',
        'assignmentStatusLatestSubmission',
      )
      .leftJoinAndSelect(
        'assignmentStatus.latestFeedback',
        'assignmentStatusLatestFeedback',
      );

    // Picture
    queryBuilder.leftJoinAndSelect('assignment.picture', 'picture');

    // Reading difficulty level
    queryBuilder.leftJoinAndSelect(
      'assignment.readingDifficultyLevel',
      'readingDifficultyLevel',
    );

    // Rubric name
    queryBuilder.leftJoinAndSelect('assignment.rubricName', 'rubricName');

    // Add assignmentOverallStatusType
    queryBuilder.innerJoinAndSelect(
      'assignmentStatus.assignmentOverallStatusType',
      'assignmentOverallStatusType',
    );

    // Add submissionStatusType
    queryBuilder.innerJoinAndSelect(
      'assignmentStatus.submissionStatusType',
      'submissionStatusType',
    );

    // Add custom join to the student class status entity based on the classTopic and user
    queryBuilder.leftJoinAndSelect(
      'student_class_status',
      'studentClassStatus',
      'studentClassStatus.class = classTopic.class AND studentClassStatus.userId = user.id',
    );

    // Get student progress based on the studentClassStatus
    queryBuilder.leftJoinAndSelect(
      'student_progress',
      'studentProgress',
      'studentProgress.id = studentClassStatus.studentProgressId',
    );

    // Get latest submission
    queryBuilder
      .leftJoinAndSelect(
        'assignmentStatus.latestSubmission',
        'latestSubmission',
      )
      .leftJoinAndSelect(
        'latestSubmission.submissionStatusType',
        'latestSubmissionSubmissionStatusType',
      )
      .leftJoinAndSelect(
        'latestSubmission.submissionType',
        'latestSubmissionSubmissionType',
      )
      .leftJoinAndSelect(
        'latestSubmissionSubmissionType.submissionTypeUsageType',
        'latestSubmissionSubmissionTypeUsageType',
      )
      .leftJoinAndSelect('latestSubmission.student', 'latestSubmissionStudent');

    // Get latest feedback
    queryBuilder
      .leftJoinAndSelect('assignmentStatus.latestFeedback', 'latestFeedback')
      .leftJoinAndSelect(
        'latestFeedback.submissionStatusType',
        'latestFeedbackSubmissionStatusType',
      )
      .leftJoinAndSelect(
        'latestFeedback.submissionType',
        'latestFeedbackSubmissionType',
      )
      .leftJoinAndSelect(
        'latestFeedbackSubmissionType.submissionTypeUsageType',
        'latestFeedbackSubmissionTypeUsageType',
      )
      .leftJoinAndSelect('latestFeedback.student', 'latestFeedbackStudent');

    // Base organization filter - admins see all assignments in their organization
    queryBuilder.andWhere('classTopic.organizationId = :organizationId', {
      organizationId: organization.id,
    });

    // Add language filter (this was missing!)
    queryBuilder.andWhere('assignment.languageId = :lang', {
      lang: this.languageContext.getID(),
    });

    // Admin-specific filters (no coach-specific assignment status filtering)
    if (pageOptionsDto.classTopic) {
      queryBuilder.andWhere('classTopic.id IN (:...classTopic)', {
        classTopic: pageOptionsDto.classTopic,
      });
    }

    // Search
    if (pageOptionsDto.search) {
      const searchTerm = pageOptionsDto.search.trim();
      queryBuilder.andWhere(
        '(assignment.assignmentName ILIKE :search OR assignment.assignmentInstructions ILIKE :search OR assignment."assignmentDescription" ILIKE :search OR assignmentType.assignmentType ILIKE :search OR assignmentType.code ILIKE :search OR classCoach.firstName ILIKE :search OR classCoach.lastName ILIKE :search OR classCoach.fullUserName ILIKE :search OR classCoach.middleName ILIKE :search OR topicCoach.firstName ILIKE :search OR topicCoach.lastName ILIKE :search OR topicCoach.fullUserName ILIKE :search OR topicCoach.middleName ILIKE :search OR class.className ILIKE :search OR topic.topicName ILIKE :search OR classTopic.title ILIKE :search OR classTopic.description ILIKE :search OR user.firstName ILIKE :search OR user.lastName ILIKE :search OR user.fullUserName ILIKE :search OR user.middleName ILIKE :search)',
        {
          search: `%${searchTerm}%`,
        },
      );
    }

    if (pageOptionsDto.assignmentFrom) {
      queryBuilder.andWhere('assignment.createdAt >= :createdAtFrom', {
        createdAtFrom: pageOptionsDto.assignmentFrom,
      });
    }

    if (pageOptionsDto.assignmentTo) {
      queryBuilder.andWhere('assignment.createdAt <= :createdAtTo', {
        createdAtTo: pageOptionsDto.assignmentTo,
      });
    }

    if (pageOptionsDto.dueDateFrom) {
      queryBuilder.andWhere('assignment.dueDate >= :dueDateFrom', {
        dueDateFrom: pageOptionsDto.dueDateFrom,
      });
    }

    if (pageOptionsDto.dueDateTo) {
      queryBuilder.andWhere('assignment.dueDate <= :dueDateTo', {
        dueDateTo: pageOptionsDto.dueDateTo,
      });
    }

    if (pageOptionsDto.feedbackDateFrom) {
      queryBuilder.andWhere(
        'latestSubmission.feedbackDue >= :feedbackDateFrom',
        {
          feedbackDateFrom: pageOptionsDto.feedbackDateFrom,
        },
      );
    }

    if (pageOptionsDto.feedbackDateTo) {
      queryBuilder.andWhere('latestSubmission.feedbackDue <= :feedbackDateTo', {
        feedbackDateTo: pageOptionsDto.feedbackDateTo,
      });
    }

    if (pageOptionsDto.dueDateWeek) {
      queryBuilder.andWhere('assignment.dueDateWeek IN (:...dueDateWeek)', {
        dueDateWeek: pageOptionsDto.dueDateWeek,
      });
    }

    if (pageOptionsDto.student) {
      queryBuilder.andWhere('user.id IN (:...student)', {
        student: pageOptionsDto.student,
      });
    }

    if (pageOptionsDto.coach) {
      queryBuilder.andWhere(
        '(classCoach.id IN (:...coach) OR topicCoach.id IN (:...coach))',
        {
          coach: pageOptionsDto.coach,
        },
      );
    }

    if (pageOptionsDto.class) {
      queryBuilder.andWhere('class.id IN (:...class)', {
        class: pageOptionsDto.class,
      });
    }

    if (
      (Array.isArray(pageOptionsDto.assignmentStatus) === false &&
        pageOptionsDto.assignmentStatus) ||
      (Array.isArray(pageOptionsDto.assignmentStatus) &&
        pageOptionsDto.assignmentStatus.length > 0)
    ) {
      if (Array.isArray(pageOptionsDto.assignmentStatus)) {
        queryBuilder.andWhere(
          'assignmentStatus.assignmentOverallStatusTypeId IN (:...assignmentStatus)',
          {
            assignmentStatus: pageOptionsDto.assignmentStatus,
          },
        );
      } else {
        queryBuilder.andWhere(
          'assignmentStatus.assignmentOverallStatusTypeId = :assignmentStatus',
          {
            assignmentStatus: pageOptionsDto.assignmentStatus,
          },
        );
      }
    } else {
      queryBuilder.andWhere(
        'assignmentStatus.assignmentOverallStatusTypeId != :assignmentStatus',
        {
          assignmentStatus: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED,
        },
      );
    }

    if (pageOptionsDto.assignmentProgress) {
      if (Array.isArray(pageOptionsDto.assignmentProgress)) {
        queryBuilder.andWhere(
          'assignmentStatus.submissionStatusTypeId IN (:...assignmentProgress)',
          {
            assignmentProgress: pageOptionsDto.assignmentProgress,
          },
        );
      } else {
        queryBuilder.andWhere(
          'assignmentStatus.submissionStatusTypeId = :assignmentProgress',
          {
            assignmentProgress: pageOptionsDto.assignmentProgress,
          },
        );
      }
    }

    if (pageOptionsDto.assignmentType) {
      if (Array.isArray(pageOptionsDto.assignmentType)) {
        queryBuilder.andWhere(
          'assignment.assignmentTypeId IN (:...assignmentType)',
          {
            assignmentType: pageOptionsDto.assignmentType,
          },
        );
      } else {
        queryBuilder.andWhere('assignment.assignmentTypeId = :assignmentType', {
          assignmentType: pageOptionsDto.assignmentType,
        });
      }
    }

    // Add default order
    queryBuilder
      .orderBy(
        `assignment.${pageOptionsDto.sortType || ASSIGNMENT_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('assignment.assignmentName', pageOptionsDto.order)
      .addOrderBy('assignment.createdAt', pageOptionsDto.order);

    queryBuilder.addSelect(['class.id', 'class.className']);
    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities: assignments, raw } =
      await queryBuilder.getRawAndEntities();

    const entities = await Promise.all(
      assignments.map(async (entity, index) => {
        const rawData = raw[index];
        const knowledgePointsGroups =
          await this.knowledgePointService.getKnowledgePoints(
            rawData?.assignment_id,
            rawData?.assignment_classTopicId,
            entity.assignment.classTopic?.class?.id,
            organization.id,
          );

        const relatedRubricName =
          await this.rubricNameService.findRubricNameByObjectType(
            RUBRIC_NAME_OBJECT_TYPE.ASSIGNMENT,
            entity.assignment.id,
          );
        const rubricTypes = relatedRubricName
          ? await this.rubricTypeService.findByRubricNameId(
              relatedRubricName.id,
            )
          : [];

        const bookmarkId = await this.bookmarkService.findOneForAssignment(
          this.userContext.getID(),
          entity.assignment.id,
        );

        const documents = await this.documentService.getDocumentsForAssignment(
          organization,
          entity.assignment.id,
          this?.userContext?.getUserTypeId(),
        );

        const classDocuments = await this.documentService.getDocumentsForClass(
          organization,
          entity.assignment.classTopic?.class?.id,
          this?.userContext?.getUserTypeId(),
        );

        const classTopicDocuments =
          await this.documentService.getDocumentsForClassTopic(
            organization,
            entity.assignment.classTopic?.id,
            this?.userContext?.getUserTypeId(),
          );

        return {
          ...entity.assignment,
          rubricTypes,
          knowledgePointsGroups,
          documents,
          classDocuments,
          classTopicDocuments,
          class: {
            id: entity.assignment.classTopic?.class?.id,
            className: entity.assignment.classTopic?.class?.className,
          },
          student: {
            id: entity.user?.id,
            firstName: entity.user?.firstName,
            lastName: entity.user?.lastName,
            fullUserName: entity.user?.fullUserName,
          },
          studentClassStatus: {
            id: rawData.studentClassStatus_id,
            classClosed: rawData.studentClassStatus_classClosed,
            averageGrade: rawData.studentClassStatus_averageGrade,
            studentProgress: {
              id: rawData.studentProgress_id,
              progress: rawData.studentProgress_progress,
              code: rawData.studentProgress_code,
            },
          },
          assignmentStatus: {
            ...entity,
            user: entity.user,
          },
          bookmarkId,
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    const plainedEntities = plainToInstance(AssignmentDto, entities, {
      excludeExtraneousValues: true,
    });

    return new PageDto(AssignmentDto, plainedEntities, pageMetaDto);
  }

  /**
   * Get admin assignment overview with status calculation and activity timeline
   */
  async getAdminAssignmentOverview(
    organization: OrganizationDto,
    assignmentId: number,
    studentId?: string,
  ): Promise<AdminAssignmentOverviewDto> {
    // First, get the assignment to ensure it exists
    const assignment = await this.assignmentRepository
      .createQueryBuilder('assignment')
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect('classTopic.class', 'class')
      .innerJoinAndSelect('classTopic.topic', 'topic')
      .innerJoinAndSelect('assignment.assignmentType', 'assignmentType')
      .leftJoinAndSelect(
        'assignment.assignmentClassification',
        'assignmentClassification',
      )
      .where('assignment.id = :assignmentId', { assignmentId })
      .andWhere('classTopic.organization.id = :organizationId', {
        organizationId: organization.id,
      })
      .getOne();

    if (!assignment) {
      throw new NotFoundException('Assignment not found');
    }

    // Prepare assignment status query and honor requested student if provided
    const requestedStudentId = studentId ? parseInt(studentId, 10) : undefined;
    const assignmentStatusQueryBuilder = this.assignmentStatusRepository
      .createQueryBuilder('assignmentStatus')
      .innerJoinAndSelect('assignmentStatus.user', 'user')
      .innerJoinAndSelect(
        'assignmentStatus.assignmentOverallStatusType',
        'assignmentOverallStatusType',
      )
      .leftJoinAndSelect(
        'assignmentStatus.latestSubmission',
        'latestSubmission',
      )
      .leftJoinAndSelect('assignmentStatus.latestFeedback', 'latestFeedback')
      .where('assignmentStatus.assignment.id = :assignmentId', {
        assignmentId,
      })
      // Deterministic scoping: when studentId is provided, filter in the same predicate chain
      .andWhere(
        requestedStudentId !== undefined
          ? 'user.id = :requestedStudentId'
          : '1=1',
        requestedStudentId !== undefined ? { requestedStudentId } : {},
      );

    const assignmentStatus = await assignmentStatusQueryBuilder.getOne();

    let user: any = null;

    if (assignmentStatus) {
      user = assignmentStatus.user;
    } else {
      // If no assignment status exists but a studentId was explicitly requested,
      // try to resolve the user's name directly to improve UX and expose diagnostics
      if (requestedStudentId !== undefined) {
        try {
          // findOne(id, organization, findByCognitoId=false) to lookup by numeric id within org
          user = await this.userService.findOne(
            requestedStudentId,
            organization.id,
            false,
          );
        } catch (e) {
          this.logger.warn(
            `No assignment status and user lookup failed for student ${requestedStudentId} on assignment ${assignmentId}`,
          );
        }
      }
      this.logger.warn(
        `No assignment status found for assignment ${assignmentId}`,
      );
    }
    const now = new Date();
    const dueDate = assignment.dueDate ? new Date(assignment.dueDate) : null;
    const submittedAt = assignmentStatus?.latestSubmission?.submissionAt
      ? new Date(assignmentStatus.latestSubmission.submissionAt)
      : null;

    // Debug logging for user data
    this.logger.debug('User data:', {
      id: user?.id,
      firstName: user?.firstName,
      lastName: user?.lastName,
      email: user?.email,
    });

    // Calculate student submission status and timing metrics
    const submissionStatusData = this.calculateStudentSubmissionStatus(
      assignment,
      assignmentStatus,
      dueDate,
      submittedAt,
      now,
    );
    const {
      submissionStatus,
      daysUntilDue,
      daysOverdue,
      daysSubmittedEarlyLate,
      // Key dates available for future status flagging implementation
      // assignedAt,
      // dueAt,
      // submittedAt: submittedAtISO
    } = submissionStatusData;

    // Calculate coach feedback status
    const gradedAt = assignmentStatus?.latestFeedback?.submissionAt
      ? new Date(assignmentStatus.latestFeedback.submissionAt)
      : null;

    // Get feedback due date for coach timing calculations
    // Create student submissions array for timing calculation if we have submission data
    const studentSubmissions =
      submittedAt && assignmentStatus?.latestSubmission
        ? [assignmentStatus.latestSubmission]
        : [];
    const feedbackDueAt = submittedAt
      ? this.calculateFeedbackDueDate(assignment, studentSubmissions)
      : null;

    // Get feedback closure data
    const latestFeedback = assignmentStatus?.latestFeedback;
    const feedbackClosed = latestFeedback?.closed || false;

    const feedbackStatusData = this.calculateCoachFeedbackStatus(
      assignment,
      assignmentStatus,
      submittedAt,
      gradedAt,
      feedbackDueAt,
      feedbackClosed,
      now,
    );
    const {
      feedbackStatus,
      daysGradedEarlyLate,
      daysSinceFeedbackPeriodStarted,
      // Key dates available for future status flagging implementation
      // submittedAt: feedbackSubmittedAt,
      // feedbackDueAt: feedbackDueAtISO,
      // gradedAt: gradedAtISO
    } = feedbackStatusData;
    const feedbackClosedAt =
      feedbackClosed && latestFeedback?.submissionAt
        ? new Date(latestFeedback.submissionAt)
        : null;

    // Calculate individual assignment coach feedback timing
    const coachFeedbackTiming = this.calculateIndividualCoachFeedbackTiming(
      submittedAt,
      gradedAt,
      feedbackDueAt,
      assignment.turnAroundTime,
      feedbackClosed,
      feedbackClosedAt,
      now,
    );

    // Calculate on-track confidence (simplified version)
    const onTrackConfidence = this.calculateOnTrackConfidence(
      submissionStatus.text,
      daysUntilDue,
      daysOverdue,
    );

    // Get recent activity timeline
    const activity = this.buildAssignmentActivity(
      assignment,
      assignmentStatus,
      user,
      submittedAt,
    );

    // Calculate consistent assignment status based on real-time individual statuses
    const finalAssignmentStatus = this.calculateConsistentAssignmentStatus(
      submissionStatus.text,
      feedbackStatus.text,
      assignmentStatus?.assignmentOverallStatusType?.displayText,
    );

    // Debug logging for status alignment issues
    this.logger.debug('Assignment status calculations:', {
      assignmentId,
      dbStatus: assignmentStatus?.assignmentOverallStatusType?.displayText,
      calculatedOverallStatus: finalAssignmentStatus,
      submissionStatus,
      feedbackStatus,
      daysSubmittedEarlyLate,
      daysSinceFeedbackPeriodStarted,
      hasAssignmentStatus: !!assignmentStatus,
    });

    // Calculate consistent round and effective completion (same logic as student/coach views)
    const currentRound = this.calculateConsistentRound(assignmentStatus);
    const isEffectivelyComplete =
      this.isAssignmentEffectivelyComplete(assignmentStatus);

    // Get all available knowledge points for this assignment context
    // This ensures admin view has access to all KPs that might be referenced in comments
    const availableKnowledgePoints =
      await this.getAvailableKnowledgePointsForAssignment(
        assignment,
        organization,
      );

    // Get submissions overview data (prefer requested student if provided)
    const effectiveUserIdForOverview = requestedStudentId ?? user?.id;
    const submissionsOverview = await this.getSubmissionsOverview(
      organization,
      assignmentId,
      effectiveUserIdForOverview,
      availableKnowledgePoints,
    );

    return plainToInstance(
      AdminAssignmentOverviewDto,
      {
        assignmentId: assignment.id.toString(),
        title: assignment.assignmentName,
        assignmentType: assignment.assignmentType?.assignmentType || 'Unknown',
        assignmentClassification: assignment.assignmentClassification
          ? {
              id: assignment.assignmentClassification.id.toString(),
              code: assignment.assignmentClassification.code,
              name: assignment.assignmentClassification.assignmentType,
            }
          : undefined,
        assignmentStatus: finalAssignmentStatus,
        // Add consistent round calculation and effective completion status
        isEffectivelyComplete,
        currentRoundConsistent: currentRound,
        roundProgressDisplay: `${currentRound}/${assignment.maxRounds || 1} Rounds`,
        assignee: {
          id: (effectiveUserIdForOverview?.toString?.() as string) || 'unknown',
          name: user
            ? [user.firstName, user.lastName].filter(Boolean).join(' ') ||
              user.email ||
              'Unknown User'
            : requestedStudentId !== undefined
              ? 'Selected Student'
              : 'No Student Assigned',
        },
        course: {
          id: assignment.classTopic.class.id.toString(),
          name: assignment.classTopic.class.className,
        },
        dueAt: assignment.dueDate?.toISOString() || null,
        submittedAt: submittedAt?.toISOString() || null,
        gradedAt:
          assignmentStatus?.latestFeedback?.submissionAt?.toISOString() || null,
        submissionStatus,
        feedbackStatus,
        daysUntilDue,
        daysOverdue,
        daysSubmittedEarlyLate,
        daysGradedEarlyLate,
        daysSinceFeedbackPeriodStarted,
        onTrackConfidence,
        coachFeedbackTiming,
        activity: activity.slice(0, 10), // Limit to 10 most recent activities
        submissionsOverview,
        availableKnowledgePoints,
        diagnostics: assignmentStatus
          ? undefined
          : {
              missingAssignmentStatus: true,
              requestedStudentId: requestedStudentId?.toString(),
            },
      },
      {
        excludeExtraneousValues: true,
      },
    );
  }

  /**
   * Get ALL knowledge points from database for comprehensive comment lookup
   * This ensures any knowledge point ID referenced in comments can be resolved
   */
  private async getAvailableKnowledgePointsForAssignment(
    assignment: any,
    organization: OrganizationDto,
  ) {
    try {
      // Get ALL organization knowledge points - not limited to assignment-specific ones
      // This ensures any knowledge point ID referenced in comments can be resolved
      const orgKnowledgePointsGrouped =
        await this.knowledgePointService.getAllOrganizationKnowledgePoints(
          organization,
        );

      // Flatten the grouped structure to a simple array with complete data
      const knowledgePoints = [];
      if (Array.isArray(orgKnowledgePointsGrouped)) {
        for (const group of orgKnowledgePointsGrouped) {
          if (group && Array.isArray(group.knowledgePoints)) {
            for (const kp of group.knowledgePoints) {
              knowledgePoints.push({
                id: kp.id,
                code: kp.code,
                knowledgePointName: kp.knowledgePointName,
                name: kp.knowledgePointName, // Fallback for legacy references
                knowledgePointClassification: {
                  id: kp.knowledgePointClassification?.id || group.id,
                  code: kp.knowledgePointClassification?.code || group.code,
                  knowledgePointClassificationName:
                    kp.knowledgePointClassification
                      ?.knowledgePointClassificationName ||
                    group.knowledgePointClassificationName,
                  name:
                    kp.knowledgePointClassification
                      ?.knowledgePointClassificationName ||
                    group.knowledgePointClassificationName, // Fallback for legacy references
                  order: kp.knowledgePointClassification?.order || group.order,
                },
                order: kp.order || 0,
              });
            }
          }
        }
      }

      // If still no knowledge points, try direct database query as fallback
      if (knowledgePoints.length === 0) {
        this.logger.warn(
          `No knowledge points found via getAllOrganizationKnowledgePoints for org ${organization.id}, attempting direct query`,
        );

        // Try assignment-specific knowledge points as absolute fallback
        const assignmentKnowledgePointsGrouped =
          await this.knowledgePointService.getKnowledgePoints(
            assignment.id,
            assignment.classTopic?.id,
            assignment.classTopic?.class?.id,
            organization.id,
          );

        if (Array.isArray(assignmentKnowledgePointsGrouped)) {
          for (const group of assignmentKnowledgePointsGrouped) {
            if (group && Array.isArray(group.knowledgePoints)) {
              for (const kp of group.knowledgePoints) {
                knowledgePoints.push({
                  id: kp.id,
                  code: kp.code,
                  knowledgePointName: kp.knowledgePointName,
                  name: kp.knowledgePointName,
                  knowledgePointClassification: {
                    id: kp.knowledgePointClassification?.id || group.id,
                    code: kp.knowledgePointClassification?.code || group.code,
                    knowledgePointClassificationName:
                      kp.knowledgePointClassification
                        ?.knowledgePointClassificationName ||
                      group.knowledgePointClassificationName,
                    name:
                      kp.knowledgePointClassification
                        ?.knowledgePointClassificationName ||
                      group.knowledgePointClassificationName,
                    order:
                      kp.knowledgePointClassification?.order || group.order,
                  },
                  order: kp.order || 0,
                });
              }
            }
          }
        }
      }

      this.logger.debug(
        `Retrieved ${knowledgePoints.length} knowledge points for assignment ${assignment.id} (organization-wide lookup)`,
      );

      // DEBUG: Log the knowledge point IDs we retrieved
      console.log(
        `[DEBUG] ALL Knowledge points for assignment ${assignment.id} (org-wide):`,
      );
      console.log(
        `[DEBUG] KP IDs: [${knowledgePoints.map((kp) => `${kp.id}:${kp.knowledgePointName}`).join(', ')}]`,
      );
      console.log(`[DEBUG] Total KPs: ${knowledgePoints.length}`);

      return knowledgePoints;
    } catch (error) {
      this.logger.warn(
        `Failed to get available knowledge points for assignment ${assignment.id}:`,
        error,
      );
      return [];
    }
  }

  /**
   * Calculate student submission status and related timing metrics
   */
  private calculateStudentSubmissionStatus(
    assignment: any,
    assignmentStatus: any,
    dueDate: Date | null,
    submittedAt: Date | null,
    now: Date = new Date(),
  ): {
    submissionStatus: StatusObject;
    daysUntilDue?: number;
    daysOverdue?: number;
    daysSubmittedEarlyLate?: number; // Negative = early, positive = late, undefined = not submitted
    // Key date factors for transparency
    assignedAt: string;
    dueAt: string | null;
    submittedAt: string | null;
  } {
    let submissionStatusCode: StudentStatusCode;
    let daysUntilDue: number | undefined;
    let daysOverdue: number | undefined;

    // Always calculate status using approved criteria to ensure consistency
    // User-approved status values: 'Submitted On Time', 'Submitted Late', 'Submission Due Soon', 'Awaiting Submission'
    if (dueDate) {
      const timeDiff = dueDate.getTime() - now.getTime();
      const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
      const hoursDiff = Math.ceil(timeDiff / (1000 * 3600)); // Calculate hours for 6-hour threshold

      if (submittedAt && submittedAt > dueDate) {
        submissionStatusCode = STUDENT_STATUS_CODES.SUBMITTED_LATE;
      } else if (!submittedAt && now > dueDate) {
        daysOverdue = Math.ceil(
          (now.getTime() - dueDate.getTime()) / (1000 * 3600 * 24),
        );
        submissionStatusCode = STUDENT_STATUS_CODES.AWAITING_SUBMISSION; // Overdue submissions still awaiting submission
      } else if (!submittedAt && hoursDiff <= 6 && hoursDiff >= 0) {
        // Use 6-hour threshold instead of 3 days
        daysUntilDue = Math.ceil(hoursDiff / 24); // Convert back to days for backward compatibility
        submissionStatusCode = STUDENT_STATUS_CODES.SUBMISSION_DUE_SOON;
      } else if (submittedAt && submittedAt <= dueDate) {
        submissionStatusCode = STUDENT_STATUS_CODES.SUBMITTED_ON_TIME;
      } else {
        // More than 6 hours until due date
        daysUntilDue = daysDiff > 0 ? daysDiff : undefined;
        submissionStatusCode = STUDENT_STATUS_CODES.AWAITING_SUBMISSION;
      }
    } else {
      // No due date - determine status based on submission existence
      submissionStatusCode = submittedAt
        ? STUDENT_STATUS_CODES.SUBMITTED_ON_TIME
        : STUDENT_STATUS_CODES.AWAITING_SUBMISSION;
    }

    // Calculate days submitted early/late (only if both submission and due date exist)
    let daysSubmittedEarlyLate: number | undefined;
    if (submittedAt && dueDate) {
      const timeDiffMs = submittedAt.getTime() - dueDate.getTime();
      daysSubmittedEarlyLate = timeDiffMs / (1000 * 60 * 60 * 24); // Convert to days
      // Round to 2 decimal places for precision
      daysSubmittedEarlyLate = Math.round(daysSubmittedEarlyLate * 100) / 100;

      // Debug logging for timing issues
      this.logger.debug('Submission timing calculation:', {
        dueDate: dueDate.toISOString(),
        submittedAt: submittedAt.toISOString(),
        timeDiffMs,
        daysSubmittedEarlyLate,
        hoursLate: timeDiffMs / (1000 * 60 * 60),
      });
    }

    const submissionStatus = getStudentStatus(submissionStatusCode);

    return {
      submissionStatus,
      daysUntilDue,
      daysOverdue,
      daysSubmittedEarlyLate, // Negative = early, positive = late
      // Key date factors for transparency and frontend use
      assignedAt: assignment.createdAt.toISOString(),
      dueAt: dueDate?.toISOString() || null,
      submittedAt: submittedAt?.toISOString() || null,
    };
  }

  /**
   * Calculate coach feedback status based on submission, grading timestamps, and closure state
   * Only considers feedback "complete" if it's actually closed/submitted
   */
  private calculateCoachFeedbackStatus(
    assignment: any,
    assignmentStatus: any,
    submittedAt: Date | null,
    gradedAt: Date | null,
    feedbackDueAt: Date | null,
    feedbackClosed: boolean = false,
    now: Date = new Date(),
  ): {
    feedbackStatus: StatusObject;
    daysGradedEarlyLate?: number; // Negative = early, positive = late, undefined = not graded
    daysSinceFeedbackPeriodStarted?: number; // Days since feedback period started (student submitted)
    // Key date factors for transparency
    submittedAt: string | null;
    feedbackDueAt: string | null;
    gradedAt: string | null;
  } {
    // Prefer DB-driven feedback status; fall back to computed
    const dbFeedbackStatus =
      assignmentStatus?.latestFeedback?.submissionStatusType
        ?.submissionStatusTypeName;

    let feedbackStatusCode: CoachStatusCode;

    if (dbFeedbackStatus) {
      // Map existing DB status to new codes (temporary during transition)
      feedbackStatusCode = this.mapLegacyFeedbackStatus(dbFeedbackStatus);
    } else if (!submittedAt) {
      feedbackStatusCode = COACH_STATUS_CODES.AWAITING_GRADING;
    } else if (!gradedAt) {
      // Calculate timing for feedback due status using 6-hour threshold like student logic
      // Use assignment turnaround time, default 72 hours
      const assignmentTurnaroundHours = assignment.turnAroundTime || 72;
      const feedbackDueDate = new Date(
        submittedAt.getTime() + assignmentTurnaroundHours * 60 * 60 * 1000,
      );

      // Calculate time until feedback is due
      const timeUntilFeedbackDue = feedbackDueDate.getTime() - now.getTime();
      const hoursUntilFeedbackDue = Math.ceil(
        timeUntilFeedbackDue / (1000 * 3600),
      );

      if (timeUntilFeedbackDue < 0) {
        // Feedback is overdue - now using the new GRADING_OVERDUE status
        feedbackStatusCode = COACH_STATUS_CODES.GRADING_OVERDUE;
      } else if (hoursUntilFeedbackDue <= 6) {
        // Use 6-hour threshold like student logic
        feedbackStatusCode = COACH_STATUS_CODES.GRADING_DUE_SOON;
      } else {
        feedbackStatusCode = COACH_STATUS_CODES.AWAITING_GRADING;
      }
    } else {
      // Check if feedback is actually closed/submitted before marking as complete
      if (!feedbackClosed) {
        // Feedback provided but not closed - treat as still pending/overdue
        const assignmentTurnaroundHours = assignment.turnAroundTime || 72;
        const feedbackDueDate = new Date(
          submittedAt.getTime() + assignmentTurnaroundHours * 60 * 60 * 1000,
        );

        // Calculate time until feedback is due
        const timeUntilFeedbackDue = feedbackDueDate.getTime() - now.getTime();
        const hoursUntilFeedbackDue = Math.ceil(
          timeUntilFeedbackDue / (1000 * 3600),
        );

        if (timeUntilFeedbackDue < 0) {
          // Feedback is overdue even though graded timestamp exists
          feedbackStatusCode = COACH_STATUS_CODES.GRADING_OVERDUE;
        } else if (hoursUntilFeedbackDue <= 6) {
          feedbackStatusCode = COACH_STATUS_CODES.GRADING_DUE_SOON;
        } else {
          feedbackStatusCode = COACH_STATUS_CODES.AWAITING_GRADING;
        }
      } else {
        // Feedback is closed - calculate timeliness using actual assignment turnaround time and feedback due date
        if (feedbackDueAt) {
          // Use the actual feedback due date to determine if grading was on time
          const isOnTime = gradedAt <= feedbackDueAt;
          feedbackStatusCode = isOnTime
            ? COACH_STATUS_CODES.GRADED_ON_TIME
            : COACH_STATUS_CODES.GRADED_LATE;
        } else {
          // Fallback: if no feedbackDueAt available, use assignment turnaround time
          const assignmentTurnaroundHours = assignment.turnAroundTime || 72; // Use hours directly, default 72h
          const feedbackTimeMs = gradedAt.getTime() - submittedAt.getTime();
          const feedbackHours = feedbackTimeMs / (1000 * 3600); // Convert to hours

          if (feedbackHours <= assignmentTurnaroundHours) {
            feedbackStatusCode = COACH_STATUS_CODES.GRADED_ON_TIME;
          } else {
            feedbackStatusCode = COACH_STATUS_CODES.GRADED_LATE;
          }
        }
      }
    }

    const feedbackStatus = getCoachStatus(feedbackStatusCode);

    // Calculate days graded early/late (only if feedback is closed and due date exists)
    let daysGradedEarlyLate: number | undefined;
    if (feedbackClosed && gradedAt && feedbackDueAt) {
      const timeDiffMs = gradedAt.getTime() - feedbackDueAt.getTime();
      daysGradedEarlyLate = timeDiffMs / (1000 * 60 * 60 * 24); // Convert to days
      // Round to 2 decimal places for precision
      daysGradedEarlyLate = Math.round(daysGradedEarlyLate * 100) / 100;
    }

    // Calculate days since feedback period started (when student submitted)
    let daysSinceFeedbackPeriodStarted: number | undefined;
    if (submittedAt) {
      const timeDiffMs = now.getTime() - submittedAt.getTime();
      daysSinceFeedbackPeriodStarted = timeDiffMs / (1000 * 60 * 60 * 24); // Convert to days
      // Round to 2 decimal places for precision
      daysSinceFeedbackPeriodStarted =
        Math.round(daysSinceFeedbackPeriodStarted * 100) / 100;

      // Debug logging for timing issues
      this.logger.debug('Feedback period timing calculation:', {
        now: now.toISOString(),
        submittedAt: submittedAt.toISOString(),
        timeDiffMs,
        daysSinceFeedbackPeriodStarted,
      });
    }

    return {
      feedbackStatus,
      daysGradedEarlyLate, // Negative = early, positive = late
      daysSinceFeedbackPeriodStarted, // Days since student submitted and feedback period started
      // Key date factors for transparency and frontend use
      submittedAt: submittedAt?.toISOString() || null,
      feedbackDueAt: feedbackDueAt?.toISOString() || null,
      gradedAt: gradedAt?.toISOString() || null,
    };
  }

  /**
   * Calculate consistent assignment status based on real-time individual statuses
   * This ensures overall status aligns with what students and coaches see
   */
  private calculateConsistentAssignmentStatus(
    submissionStatus: string,
    feedbackStatus: string,
    dbStatus?: string,
  ): string {
    // If we have real-time status data, use logic to determine overall status
    if (submissionStatus && feedbackStatus) {
      // Check if assignment is completed (both submission and feedback done)
      const submissionComplete =
        submissionStatus.includes('Submitted') ||
        submissionStatus.includes('submitted');
      const feedbackComplete =
        feedbackStatus.includes('Graded') ||
        feedbackStatus.includes('graded') ||
        feedbackStatus.includes('On Time') ||
        feedbackStatus.includes('Late');

      if (submissionComplete && feedbackComplete) {
        return 'Done';
      } else if (submissionComplete && !feedbackComplete) {
        // Student submitted, waiting for coach
        if (
          feedbackStatus.includes('Overdue') ||
          feedbackStatus.includes('overdue')
        ) {
          return 'Feedback Overdue';
        } else if (feedbackStatus.includes('Due Soon')) {
          return 'Feedback Due Soon';
        }
        return 'Awaiting Feedback';
      } else if (!submissionComplete) {
        // Student hasn't submitted yet
        if (submissionStatus.includes('overdue')) {
          return 'Submission Overdue';
        } else if (submissionStatus.includes('Due Soon')) {
          return 'Submission Due Soon';
        }
        return 'Draft 1'; // Default for unsubmitted
      }
    }

    // Fallback to database status if available, otherwise default
    return dbStatus || 'Not Started';
  }

  /**
   * Calculate current round using same logic as student/coach frontend views
   * This ensures consistency between admin overview and student/coach displays
   */
  private calculateConsistentRound(assignmentStatus: any): number {
    if (!assignmentStatus) return 1;

    const { latestSubmission, latestFeedback } = assignmentStatus;

    // Extract round numbers - same logic as frontend
    const roundSubmission = latestSubmission?.submissionType?.round ?? 0;
    const roundFeedback = latestFeedback?.submissionType?.round ?? 0;

    // Use Math.max like frontend, minimum 1
    return Math.max(roundSubmission, roundFeedback, 1);
  }

  /**
   * Determine if assignment is effectively complete from workflow perspective
   * Uses same logic as coach frontend "Done" status
   */
  private isAssignmentEffectivelyComplete(assignmentStatus: any): boolean {
    if (!assignmentStatus?.assignmentOverallStatusType) {
      return false;
    }

    const status =
      assignmentStatus.assignmentOverallStatusType.assignmentOverallStatus;

    // Same logic as coach frontend
    return (
      status === 'COMPLETED' ||
      status?.includes('FEEDBACK') ||
      status === 'TO_BE_PUBLISHED' ||
      status === 'PUBLISHED' ||
      status === 'PLAGIARIZED'
    );
  }

  /**
   * Calculate on-track confidence score
   */
  private calculateOnTrackConfidence(
    submissionStatus: string,
    daysUntilDue?: number,
    daysOverdue?: number,
  ): number {
    switch (submissionStatus) {
      case 'On track':
        if (daysUntilDue !== undefined) {
          // More days = higher confidence
          return Math.min(0.9, 0.5 + daysUntilDue * 0.1);
        }
        return 0.85;
      case 'Submitted on time':
        return 0.9; // High confidence for on-time submission
      case 'Due soon':
        if (daysUntilDue !== undefined) {
          // Less time = lower confidence
          return Math.max(0.3, 0.7 - daysUntilDue * 0.1);
        }
        return 0.6;
      case 'Overdue':
        if (daysOverdue !== undefined) {
          // More overdue = lower confidence
          return Math.max(0.1, 0.4 - daysOverdue * 0.05);
        }
        return 0.2;
      case 'Late but submitted':
        return 0.5;
      default:
        return 0.5;
    }
  }

  /**
   * Get submissions overview for tracking program progress
   */
  private async getSubmissionsOverview(
    organization: OrganizationDto,
    assignmentId: number,
    userId?: number,
    availableKnowledgePoints?: any[],
  ) {
    if (!userId) {
      return null;
    }

    // Get all submissions for this assignment and user with enhanced feedback relationships
    const submissions = await this.submissionRepository
      .createQueryBuilder('submission')
      .innerJoinAndSelect('submission.assignment', 'assignment')
      .innerJoinAndSelect('submission.student', 'student')
      .innerJoinAndSelect('submission.submissionType', 'submissionType')
      .innerJoinAndSelect(
        'submissionType.submissionTypeUsageType',
        'submissionTypeUsageType',
      )
      .innerJoinAndSelect(
        'submission.submissionStatusType',
        'submissionStatusType',
      )
      // Enhanced joins for complete feedback data
      .leftJoinAndSelect('submission.feedbackKnowledgePoints', 'fkp')
      .leftJoinAndSelect('fkp.knowledgePoint', 'kp')
      .leftJoinAndSelect('kp.knowledgePointClassification', 'kpc')
      .leftJoinAndSelect('fkp.feedbackType', 'ft')
      .leftJoinAndSelect('fkp.feedbackKnowledgePointSource', 'fkps')
      .leftJoinAndSelect('submission.feedbackGrades', 'fg')
      .leftJoinAndSelect('fg.rubricType', 'rt')
      .where('submission.assignment.id = :assignmentId', { assignmentId })
      .andWhere('submission.student.id = :userId', { userId })
      .andWhere('submission.organization.id = :organizationId', {
        organizationId: organization.id,
      })
      // Count only feedback submissions, or drafts that are closed (mirror elsewhere in the codebase)
      .andWhere(
        '((submissionTypeUsageType.id = :feedbackType) OR (submissionTypeUsageType.id = :draftType AND submission.closed = true))',
        {
          draftType: SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
          feedbackType: SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK,
        },
      )
      .orderBy('submission.id', 'ASC')
      .getMany();

    // Get assignment details for requirements
    const assignment = await this.assignmentRepository
      .createQueryBuilder('assignment')
      .where('assignment.id = :assignmentId', { assignmentId })
      .getOne();

    if (!assignment) {
      return null;
    }

    // Get assignment status for consistent round calculation
    const assignmentStatus = await this.assignmentStatusRepository.findOne({
      where: {
        assignment: { id: assignmentId },
        user: { id: userId },
      },
      relations: [
        'latestSubmission',
        'latestFeedback',
        'latestSubmission.submissionType',
        'latestFeedback.submissionType',
      ],
    });

    const totalSubmissions = submissions.length;
    const latestSubmission = submissions[totalSubmissions - 1]; // Get last submission (most recent) since we order ASC

    let latestSubmissionData = null;
    if (latestSubmission) {
      // Calculate word count from autosave content
      const content = latestSubmission.autosaveContent
        ? this.parseSubmissionContentToText(latestSubmission.autosaveContent)
        : '';
      const wordCount = content.split(/\s+/).filter(Boolean).length;

      // Check if submission was on time
      const onTimeSubmission = assignment.dueDate
        ? new Date(latestSubmission.submissionAt) <=
          new Date(assignment.dueDate)
        : true;

      // Basic instruction compliance check (simplified - could be enhanced with AI analysis)
      const followedInstructions = this.checkInstructionCompliance(
        content,
        assignment.assignmentInstructions,
      );

      // Calculate detailed timing information for latest submission
      const studentSubmissionsForTiming = submissions.filter(
        (sub) =>
          sub.submissionType.submissionTypeUsageType.id ===
          SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
      );

      const latestTimingInfo = this.calculateIndividualSubmissionTiming(
        latestSubmission,
        assignment,
        studentSubmissionsForTiming,
      );

      // Calculate due dates based on submission type
      const isStudentSubmission =
        latestSubmission.submissionType.submissionTypeUsageType.id ===
        SUBMISSION_TYPE_USAGE_TYPE.DRAFT;

      const submissionDueAt = assignment.dueDate
        ? new Date(assignment.dueDate)
        : null;
      const feedbackDueAt = !isStudentSubmission
        ? this.calculateFeedbackDueDate(assignment, studentSubmissionsForTiming)
        : null;

      latestSubmissionData = {
        id: latestSubmission.id,
        submissionAt: latestSubmission.submissionAt.toISOString(),
        submissionDueAt: submissionDueAt?.toISOString() || null,
        feedbackDueAt: feedbackDueAt?.toISOString() || null,
        wordCount,
        followedInstructions,
        onTimeSubmission,
        // Detailed timing information
        completedOnTime: latestTimingInfo.completedOnTime,
        daysCompletedEarlyLate: latestTimingInfo.daysCompletedEarlyLate,
        plagiarized: latestSubmission.plagiarized,
        plagiarizedDate: latestSubmission.plagiarizedDate?.toISOString(),
        processingComplete: !latestSubmission.processing,
        feedbackComplete: latestSubmission.feedbackComplete,
      };
    }

    // Calculate progress metrics - separate student and coach work
    const studentSubmissions = submissions.filter(
      (sub) =>
        sub.submissionType.submissionTypeUsageType.id ===
        SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
    );
    const coachFeedback = submissions.filter(
      (sub) =>
        sub.submissionType.submissionTypeUsageType.id ===
        SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK,
    );

    const onTimeStudentSubmissions = studentSubmissions.filter((sub) =>
      assignment.dueDate
        ? new Date(sub.submissionAt) <= new Date(assignment.dueDate)
        : true,
    );

    const onTimeCoachFeedback = coachFeedback.filter((sub) =>
      assignment.dueDate
        ? new Date(sub.submissionAt) <= new Date(assignment.dueDate)
        : true,
    );

    const plagiarismFlags = submissions.filter((sub) => sub.plagiarized).length;

    // Calculate average word count - only from student draft submissions
    const draftSubmissions = submissions.filter(
      (sub) =>
        sub.submissionType.submissionTypeUsageType.id ===
        SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
    );
    const wordCounts = draftSubmissions.map((sub) => {
      const content = sub.autosaveContent
        ? this.parseSubmissionContentToText(sub.autosaveContent)
        : '';
      return content.split(/\s+/).filter(Boolean).length;
    });
    const averageWordCount =
      wordCounts.length > 0
        ? Math.round(
            wordCounts.reduce((sum, count) => sum + count, 0) /
              wordCounts.length,
          )
        : 0;

    // Get user's total completed assignments for this organization
    const totalCompletedAssignments = await this.assignmentStatusRepository
      .createQueryBuilder('assignmentStatus')
      .innerJoin('assignmentStatus.assignment', 'assignment')
      .innerJoin('assignment.classTopic', 'classTopic')
      .where('assignmentStatus.user.id = :userId', { userId })
      .andWhere('classTopic.organization.id = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('assignmentStatus.latestSubmission IS NOT NULL')
      .getCount();

    // Calculate instruction compliance percentage (simplified) - separate for student and coach
    const compliantStudentSubmissions = studentSubmissions.filter((sub) => {
      const content = sub.autosaveContent
        ? this.parseSubmissionContentToText(sub.autosaveContent)
        : '';
      return this.checkInstructionCompliance(
        content,
        assignment.assignmentInstructions,
      );
    });

    const compliantCoachFeedback = coachFeedback.filter((sub) => {
      const content = sub.autosaveContent
        ? this.parseSubmissionContentToText(sub.autosaveContent)
        : '';
      return this.checkInstructionCompliance(
        content,
        assignment.assignmentInstructions,
      );
    });

    // Keep original compliantSubmissions for backward compatibility
    const compliantSubmissions = [
      ...compliantStudentSubmissions,
      ...compliantCoachFeedback,
    ];

    // Get detailed submission data for all submissions
    // Use the passed availableKnowledgePoints parameter
    const knowledgePointsForProcessing = availableKnowledgePoints || [];
    const allSubmissionsData = await Promise.all(
      submissions.map(async (submission) => {
        // Log autosaveContent for debugging
        this.logger.debug(
          `Processing submission ${submission.id}, autosaveContent type:`,
          typeof submission.autosaveContent,
        );
        this.logger.debug(
          `autosaveContent is null/undefined:`,
          !submission.autosaveContent,
        );

        // Log the actual structure for debugging
        if (submission.autosaveContent) {
          try {
            const structurePreview = JSON.stringify(
              submission.autosaveContent,
              null,
              2,
            ).substring(0, 500);
            this.logger.debug(
              `autosaveContent structure for submission ${submission.id}:`,
              structurePreview,
            );
          } catch (error) {
            this.logger.debug(
              `Could not stringify autosaveContent for submission ${submission.id}:`,
              error,
            );
          }
        }

        let content = '';
        if (submission.autosaveContent) {
          try {
            content = this.parseSubmissionContentToText(
              submission.autosaveContent,
            );
          } catch (error) {
            this.logger.warn(
              `Error parsing content for submission ${submission.id}:`,
              error,
            );
            content = '';
          }
        }

        // Only calculate word count for draft submissions (student content)
        // Feedback submissions contain coach feedback, not student content
        const isDraftSubmission =
          submission.submissionType?.submissionTypeUsageType?.id ===
          SUBMISSION_TYPE_USAGE_TYPE.DRAFT;
        const wordCount =
          isDraftSubmission && content
            ? content.split(/\s+/).filter(Boolean).length
            : 0;

        const onTimeSubmission = assignment.dueDate
          ? new Date(submission.submissionAt) <= new Date(assignment.dueDate)
          : true;

        // Calculate detailed timing information for this submission
        const timingInfo = this.calculateIndividualSubmissionTiming(
          submission,
          assignment,
          studentSubmissions,
        );

        const followedInstructions = this.checkInstructionCompliance(
          content,
          assignment.assignmentInstructions,
        );

        // Get feedback information if available
        let feedbackData = null;
        let detailedFeedbackData = null;

        // Determine actual feedback completion status (fixes data inconsistencies)
        const feedbackCompleteResult =
          await this.determineActualFeedbackComplete(submission);

        if (feedbackCompleteResult.isComplete) {
          try {
            // Get complete feedback DTOs for enhanced admin view
            const [knowledgePointDtos, gradeDtos] = await Promise.all([
              this.feedbackKnowledgePointService.findAllBySubmission(
                submission.id,
              ),
              this.feedbackGradeService.findAllBySubmission(submission.id),
            ]);

            // Legacy simplified format for backward compatibility
            const knowledgePoints = (knowledgePointDtos || []).map((kp) => ({
              id: kp.id,
              name:
                // KnowledgePointDto uses knowledgePointName
                (kp.knowledgePoint as any)?.knowledgePointName ||
                (kp.knowledgePoint as any)?.name ||
                (kp.knowledgePoint as any)?.code ||
                'Knowledge Point',
              feedback: kp.feedback,
              // sequenceOfText is stored as string in entity; coerce to number when possible
              sequenceOfText: isNaN(Number(kp.sequenceOfText))
                ? undefined
                : Number(kp.sequenceOfText),
              paragraphNumber: kp.paragraphNumber,
            }));

            const grades = (gradeDtos || []).map((g) => ({
              id: g.id,
              rubricType:
                (g.rubricType as any)?.rubricType ||
                (g.rubricType as any)?.code ||
                'Rubric',
              grade: g.grade,
              maxGrade: (g.rubricType as any)?.maxGrade,
              // Optional free-text feedback not stored on grade entity at present
              feedback: undefined,
            }));

            feedbackData = {
              complete: feedbackCompleteResult.isComplete,
              feedbackCompleteReason: feedbackCompleteResult.reason,
              // We do not track an explicit feedbackAt timestamp per submission; using feedbackDue as a proxy when present
              feedbackAt: submission.feedbackDue?.toISOString(),
              knowledgePointsCount: knowledgePoints.length,
              knowledgePoints,
              grades,
              gradesCount: grades.length,
              _debug: {
                submissionId: submission.id,
                feedbackComplete: feedbackCompleteResult.isComplete,
                feedbackCompleteReason: feedbackCompleteResult.reason,
                rawKnowledgePointDtosCount: knowledgePointDtos?.length || 0,
                rawGradeDtosCount: gradeDtos?.length || 0,
                knowledgePointsMappingSuccess: true,
                gradesMappingSuccess: true,
                timestamp: new Date().toISOString(),
              },
            };

            // Enhanced detailed feedback data for admin viewing
            // Use captured knowledge points variable
            const enhancedKnowledgePoints =
              this.generateEnhancedFeedbackKnowledgePoints(
                knowledgePointDtos || [],
                submission.autosaveContent,
                knowledgePointsForProcessing,
              );

            detailedFeedbackData = {
              feedbackKnowledgePoints: enhancedKnowledgePoints,
              feedbackGrades: gradeDtos || [],
              comments: this.generateEnhancedComments(
                knowledgePointDtos || [],
                submission.autosaveContent,
                knowledgePointsForProcessing,
              ),
              flags: this.generateFlagsFromSubmission(submission),
              workflow: {
                currentStatus: submission.feedbackComplete
                  ? 'FEEDBACK_COMPLETE'
                  : 'PROCESSING',
                lastUpdated:
                  submission.feedbackDue?.toISOString() ||
                  submission.submissionAt.toISOString(),
                processingStage: this.determineProcessingStage(submission),
                nextAction: this.determineNextAction(submission),
              },
            };
          } catch (error) {
            // Add debugging info to response
            feedbackData = {
              complete: submission.feedbackComplete,
              feedbackAt: submission.feedbackDue?.toISOString(),
              knowledgePointsCount: 0,
              knowledgePoints: [],
              grades: [],
              gradesCount: 0,
              _debug: {
                error: error.message,
                errorType: error.constructor.name,
                submissionId: submission.id,
                feedbackComplete: submission.feedbackComplete,
              },
            };
            detailedFeedbackData = {
              feedbackKnowledgePoints: [],
              feedbackGrades: [],
              comments: [],
              flags: this.generateFlagsFromSubmission(submission),
              workflow: {
                currentStatus: 'ERROR',
                lastUpdated: submission.submissionAt.toISOString(),
                processingStage: 'SUBMITTED',
                nextAction: 'Review feedback processing error',
              },
            };
          }
        } else {
          // Check if knowledge points exist despite feedbackComplete being false (data inconsistency)
          // Only check for data inconsistencies on FEEDBACK submissions, not DRAFT submissions
          let dataInconsistencyInfo = null;
          // Try both methods to determine if this is a feedback submission
          // Convert to number to handle string/number type mismatch from database
          const isFeedbackSubmissionByUsageType =
            Number(submission.submissionType?.submissionTypeUsageType?.id) ===
            SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK;
          const isFeedbackSubmissionByName =
            submission.submissionType?.submissionTypeName
              ?.toUpperCase()
              .includes('FEEDBACK');
          const isFeedbackSubmission =
            isFeedbackSubmissionByUsageType || isFeedbackSubmissionByName;

          // Debug information for API response
          const submissionTypeDebugInfo = {
            submissionTypeName: submission.submissionType?.submissionTypeName,
            submissionTypeId: submission.submissionType?.id,
            submissionTypeUsageTypeId:
              submission.submissionType?.submissionTypeUsageType?.id,
            submissionTypeUsageTypeName:
              submission.submissionType?.submissionTypeUsageType
                ?.submissionTypeUsageName,
            expectedFeedbackId: SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK,
            expectedDraftId: SUBMISSION_TYPE_USAGE_TYPE.DRAFT,
            isFeedbackSubmissionByUsageType: isFeedbackSubmissionByUsageType,
            isFeedbackSubmissionByName: isFeedbackSubmissionByName,
            isFeedbackSubmission: isFeedbackSubmission,
            fullSubmissionType: submission.submissionType,
          };

          if (isFeedbackSubmission) {
            try {
              const [knowledgePointDtos, gradeDtos] = await Promise.all([
                this.feedbackKnowledgePointService.findAllBySubmission(
                  submission.id,
                ),
                this.feedbackGradeService.findAllBySubmission(submission.id),
              ]);

              if (knowledgePointDtos?.length > 0 || gradeDtos?.length > 0) {
                dataInconsistencyInfo = {
                  detected: true,
                  knowledgePointsCount: knowledgePointDtos?.length || 0,
                  gradesCount: gradeDtos?.length || 0,
                  message: `Data inconsistency: FEEDBACK submission has feedbackComplete=false but knowledge points/grades exist`,
                };
              }
            } catch (error) {
              dataInconsistencyInfo = {
                detected: false,
                error: error.message,
                errorType: error.constructor.name,
              };
            }
          } else {
            dataInconsistencyInfo = {
              detected: false,
              reason: 'DRAFT submission - knowledge points/grades not expected',
              submissionType:
                submission.submissionType?.submissionTypeName || 'Unknown',
            };
          }

          feedbackData = {
            complete: feedbackCompleteResult.isComplete,
            feedbackCompleteReason: feedbackCompleteResult.reason,
            feedbackAt: submission.feedbackDue?.toISOString(),
            knowledgePointsCount: 0,
            knowledgePoints: [],
            grades: [],
            gradesCount: 0,
            _debug: {
              reason: isFeedbackSubmission
                ? 'feedbackComplete is false'
                : 'DRAFT submission - no feedback expected',
              submissionId: submission.id,
              feedbackComplete: feedbackCompleteResult.isComplete,
              feedbackCompleteReason: feedbackCompleteResult.reason,
              submissionType:
                submission.submissionType?.submissionTypeName || 'Unknown',
              isFeedbackSubmission: isFeedbackSubmission,
              dataInconsistencyCheck: dataInconsistencyInfo,
              submissionTypeDebugInfo: submissionTypeDebugInfo,
              timestamp: new Date().toISOString(),
            },
          };
        }

        // Get documents for worksheet submissions
        let submissionDocuments = [];
        let feedbackDocuments = [];

        try {
          // Get student uploaded documents (draft documents)
          const studentDocs =
            await this.documentService.getDocumentsForSubmission(
              organization,
              submission.id,
              DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT,
            );
          submissionDocuments = studentDocs || [];

          // Get coach feedback documents
          const coachDocs =
            await this.documentService.getDocumentsForSubmission(
              organization,
              submission.id,
              DOCUMENT_LINK_ID_TYPE.SUBMISSION_FEEDBACK,
            );
          feedbackDocuments = coachDocs || [];
        } catch (error) {
          this.logger.warn(
            `Failed to fetch documents for submission ${submission.id}:`,
            error,
          );
          // Continue with empty arrays if document fetch fails
          submissionDocuments = [];
          feedbackDocuments = [];
        }

        return {
          id: submission.id,
          submissionAt: submission.submissionAt.toISOString(),
          submissionType:
            submission.submissionType?.submissionTypeName || 'Draft',
          // Use same round calculation logic as student/coach views for consistency
          submissionRound: this.calculateConsistentRound(assignmentStatus),
          wordCount,
          contentPreview:
            content.length > 500 ? content.substring(0, 500) + '...' : content, // Preview for cards
          fullContent: content, // Full content for detailed view
          rawContent: submission.autosaveContent, // Raw content for RichTextDisplay
          followedInstructions,
          onTimeSubmission,
          // Detailed timing information
          completedOnTime: timingInfo.completedOnTime,
          daysCompletedEarlyLate: timingInfo.daysCompletedEarlyLate,
          plagiarized: submission.plagiarized,
          plagiarizedDate: submission.plagiarizedDate?.toISOString(),
          processingComplete: !submission.processing,
          processingStartedAt: submission.processingStartedAt?.toISOString(),
          feedbackComplete: submission.feedbackComplete,
          feedback: feedbackData,
          detailedFeedback: detailedFeedbackData,
          closed: submission.closed,
          // Enhanced document support for worksheet assignments
          documents: submissionDocuments, // Student uploaded documents (for worksheet drafts)
          feedbackDocuments: feedbackDocuments, // Coach feedback documents (for worksheet feedback)
        };
      }),
    );

    return {
      totalSubmissions,
      latestSubmission: latestSubmissionData,
      allSubmissions: allSubmissionsData,
      progressMetrics: {
        instructionCompliance:
          totalSubmissions > 0
            ? Math.round((compliantSubmissions.length / totalSubmissions) * 100)
            : 0,
        studentInstructionCompliance:
          studentSubmissions.length > 0
            ? Math.round(
                (compliantStudentSubmissions.length /
                  studentSubmissions.length) *
                  100,
              )
            : 0,
        coachInstructionCompliance:
          coachFeedback.length > 0
            ? Math.round(
                (compliantCoachFeedback.length / coachFeedback.length) * 100,
              )
            : 0,
        averageWordCount,
        onTimeStudentSubmissionRate:
          studentSubmissions.length > 0
            ? Math.round(
                (onTimeStudentSubmissions.length / studentSubmissions.length) *
                  100,
              )
            : 0,
        onTimeCoachFeedbackRate:
          coachFeedback.length > 0
            ? Math.round(
                (onTimeCoachFeedback.length / coachFeedback.length) * 100,
              )
            : 0,
        // Removed aggregate coach feedback timing - now using individual assignment timing at top level
        plagiarismFlags,
        totalAssignmentsCompleted: totalCompletedAssignments,
      },
      assignmentRequirements: {
        instructions: assignment.assignmentInstructions,
        estimatedWordCount: this.estimateWordCountFromInstructions(
          assignment.assignmentInstructions,
        ),
        dueDate: assignment.dueDate?.toISOString() || '',
        maxRounds: assignment.maxRounds,
      },
    };
  }

  /**
   * Parse submission content to text
   */
  private parseSubmissionContentToText(
    autosaveContent: Record<string, any>,
  ): string {
    try {
      // Handle null/undefined
      if (!autosaveContent) {
        return '';
      }

      // Handle different content formats
      if (typeof autosaveContent === 'string') {
        return autosaveContent;
      }

      if (Array.isArray(autosaveContent)) {
        // Handle array of objects or strings
        const extractedText = autosaveContent
          .map((item) => {
            if (typeof item === 'string') {
              return item;
            }
            if (typeof item === 'object' && item !== null) {
              // Try to extract text from common rich text editor object structures
              if (item.text) return item.text;
              if (item.insert) return item.insert;
              if (item.content) return item.content;
              if (item.data && item.data.text) return item.data.text;
              if (item.children && Array.isArray(item.children)) {
                // Handle nested structures like Slate.js
                return item.children
                  .map((child: any) => child.text || '')
                  .join('');
              }
              // If it's an object but no text fields, try to recursively parse
              return this.parseSubmissionContentToText(item);
            }
            return '';
          })
          .filter(Boolean)
          .join(' ')
          .trim();

        this.logger.debug(
          'Extracted text from array:',
          extractedText.substring(0, 100),
        );
        return extractedText;
      }

      if (typeof autosaveContent === 'object' && autosaveContent !== null) {
        // Log structure for debugging
        this.logger.debug(
          'Parsing autosaveContent object with keys:',
          Object.keys(autosaveContent),
        );

        // Extract text from various possible structures
        const textFields = [
          'text',
          'content',
          'body',
          'value',
          'blocks',
          'ops',
          'delta',
          'document',
          'children',
        ];
        for (const field of textFields) {
          if (autosaveContent[field]) {
            this.logger.debug(
              `Found field ${field} of type:`,
              typeof autosaveContent[field],
            );

            if (typeof autosaveContent[field] === 'string') {
              return autosaveContent[field];
            }

            // Handle array of blocks/operations (like Draft.js, Quill.js, or Delta format)
            if (Array.isArray(autosaveContent[field])) {
              const text = autosaveContent[field]
                .map((item: any) => {
                  if (typeof item === 'string') return item;
                  if (item.text) return item.text;
                  if (item.insert && typeof item.insert === 'string')
                    return item.insert;
                  if (item.content) return item.content;
                  // Handle Slate.js or similar nested structures
                  if (item.children && Array.isArray(item.children)) {
                    return item.children
                      .map((child: any) => child.text || '')
                      .join('');
                  }
                  // Handle ProseMirror or similar structures
                  if (item.type === 'text' && item.text) return item.text;
                  if (item.type === 'paragraph' && item.content) {
                    return item.content.map((c: any) => c.text || '').join('');
                  }
                  return '';
                })
                .join(' ')
                .trim();

              if (text) {
                this.logger.debug(
                  'Extracted text from array field:',
                  text.substring(0, 100),
                );
                return text;
              }
            }

            // Try to extract from nested object
            if (typeof autosaveContent[field] === 'object') {
              const nestedText = this.parseSubmissionContentToText(
                autosaveContent[field],
              );
              if (
                nestedText &&
                nestedText !== '{}' &&
                !nestedText.includes('[object Object]')
              ) {
                return nestedText;
              }
            }
          }
        }

        // Handle common rich text editor formats
        if (autosaveContent.entityMap && autosaveContent.blocks) {
          // Draft.js format
          const text = autosaveContent.blocks
            .map((block: any) => block.text || '')
            .join('\n')
            .trim();
          if (text) {
            this.logger.debug(
              'Extracted Draft.js text:',
              text.substring(0, 100),
            );
            return text;
          }
        }

        // Try to extract text from any array fields that might contain text objects
        const arrayFields = Object.values(autosaveContent).filter((val) =>
          Array.isArray(val),
        );
        for (const arrayField of arrayFields) {
          const textFromArray = this.parseSubmissionContentToText(arrayField);
          if (
            textFromArray &&
            textFromArray !== '{}' &&
            !textFromArray.includes('[object Object]')
          ) {
            this.logger.debug(
              'Extracted text from array field:',
              textFromArray.substring(0, 100),
            );
            return textFromArray;
          }
        }

        // If no specific text field found, try to extract any string values
        const allValues = Object.values(autosaveContent);
        const stringValues = allValues.filter(
          (val) => typeof val === 'string' && val.trim().length > 0,
        );
        if (stringValues.length > 0) {
          const combined = stringValues.join(' ').trim();
          this.logger.debug(
            'Extracted from string values:',
            combined.substring(0, 100),
          );
          return combined;
        }

        // Last resort: stringify the object (but only if it's not empty)
        const stringified = JSON.stringify(autosaveContent);
        if (stringified !== '{}' && stringified !== 'null') {
          this.logger.debug(
            'Stringified object:',
            stringified.substring(0, 100),
          );
          return stringified;
        }
      }

      return '';
    } catch (error) {
      this.logger.warn('Error parsing submission content:', error);
      return '';
    }
  }

  /**
   * Check instruction compliance (simplified version)
   */
  private checkInstructionCompliance(
    content: string,
    instructions: string,
  ): boolean {
    if (!content || !instructions) {
      return false;
    }

    // Basic heuristics for instruction compliance
    const contentLower = content.toLowerCase();
    const instructionsLower = instructions.toLowerCase();

    // Check for basic length requirement
    const wordCount = content.split(/\s+/).filter(Boolean).length;
    if (wordCount < 50) {
      // Minimum reasonable length
      return false;
    }

    // Check for key instruction keywords (simplified approach)
    const instructionKeywords =
      instructionsLower.match(
        /\b(write|describe|explain|analyze|compare|discuss|argue|essay|paragraph)\b/g,
      ) || [];
    const keywordMatches = instructionKeywords.filter(
      (keyword) =>
        contentLower.includes(keyword) ||
        this.hasRelatedContent(contentLower, keyword),
    );

    // Basic compliance: content should be substantial and show some alignment with instructions
    return keywordMatches.length > 0 || wordCount > 100;
  }

  /**
   * Check if content has related content to instruction keywords
   */
  private hasRelatedContent(content: string, keyword: string): boolean {
    const relatedWords = {
      write: ['written', 'writing', 'wrote'],
      describe: ['description', 'describing', 'described'],
      explain: ['explanation', 'explaining', 'explained'],
      analyze: ['analysis', 'analyzing', 'analyzed'],
      compare: ['comparison', 'comparing', 'compared', 'contrast'],
      discuss: ['discussion', 'discussing', 'discussed'],
      argue: ['argument', 'arguing', 'argued'],
    };

    const related = relatedWords[keyword] || [];
    return related.some((word) => content.includes(word));
  }

  /**
   * Estimate word count from assignment instructions
   */
  private estimateWordCountFromInstructions(
    instructions: string,
  ): number | undefined {
    if (!instructions) {
      return undefined;
    }

    // Look for explicit word count requirements
    const wordCountMatch = instructions.match(/(\d+)\s*(?:words?|word count)/i);
    if (wordCountMatch) {
      return parseInt(wordCountMatch[1], 10);
    }

    // Look for page requirements (estimate 250 words per page)
    const pageMatch = instructions.match(/(\d+)\s*pages?/i);
    if (pageMatch) {
      return parseInt(pageMatch[1], 10) * 250;
    }

    // Look for paragraph requirements (estimate 100 words per paragraph)
    const paragraphMatch = instructions.match(/(\d+)\s*paragraphs?/i);
    if (paragraphMatch) {
      return parseInt(paragraphMatch[1], 10) * 100;
    }

    // Default estimates based on assignment type keywords
    const instructionsLower = instructions.toLowerCase();
    if (instructionsLower.includes('essay')) {
      return 500; // Default essay length
    } else if (instructionsLower.includes('paragraph')) {
      return 100; // Default paragraph length
    } else if (instructionsLower.includes('summary')) {
      return 150; // Default summary length
    }

    return undefined; // No estimate possible
  }

  /**
   * Find assignments with rich content for admin analysis
   * Ports logic from find-rich-content-assignments.js script
   */
  async findRichContentAssignments(
    organization: OrganizationDto,
    searchDto: RichContentSearchDto,
  ): Promise<RichContentResultDto> {
    const {
      limit = 20,
      studentId,
      submissionType,
      withHighlights = false,
      recent = false,
      mode = 'assignments',
    } = searchDto;

    // Base query for submissions with content
    const queryBuilder = this.submissionRepository
      .createQueryBuilder('submission')
      .innerJoinAndSelect('submission.assignment', 'assignment')
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoinAndSelect('classTopic.class', 'class')
      .innerJoinAndSelect('submission.student', 'student')
      .innerJoinAndSelect('submission.submissionType', 'submissionType')
      .innerJoinAndSelect(
        'submission.submissionStatusType',
        'submissionStatusType',
      )
      .where('class.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('submission.autosaveContent IS NOT NULL')
      .andWhere('submission.autosaveContent != :empty', { empty: '' });

    // Apply filters
    if (studentId) {
      queryBuilder.andWhere('submission.studentId = :studentId', { studentId });
    }

    if (submissionType) {
      queryBuilder.andWhere(
        'submissionType.submissionTypeName ILIKE :submissionType',
        {
          submissionType: `%${submissionType}%`,
        },
      );
    }

    // Filter by content with highlights/comments if requested
    if (withHighlights) {
      queryBuilder.andWhere(
        `submission.autosaveContent::text LIKE '%"type":"comment"%' OR ` +
          `submission.autosaveContent::text LIKE '%"highlight"%'`,
      );
    }

    // Order by most recent if requested
    if (recent) {
      queryBuilder.orderBy('submission.submissionAt', 'DESC');
    } else {
      queryBuilder.orderBy('submission.id', 'DESC');
    }

    // Limit results
    queryBuilder.limit(limit);

    // Execute query
    const submissions = await queryBuilder.getMany();

    // Process and analyze content
    const processedSubmissions = submissions.map((submission) => {
      const content = submission.autosaveContent;
      const analysis = this.analyzeContent(content);

      return {
        submissionId: submission.id,
        assignmentId: submission.assignment.id,
        assignmentName: submission.assignment.assignmentName,
        studentId: submission.student.id,
        studentFirstName: submission.student.firstName,
        studentLastName: submission.student.lastName,
        organizationId: organization.id,
        organizationName: organization.organizationName,
        submissionTypeName: submission.submissionType.submissionTypeName,
        submissionAt: submission.submissionAt,
        closed: submission.closed,
        plagiarized: submission.plagiarized || false,
        feedbackComplete: submission.feedbackComplete || false,
        contentAnalysis: analysis,
        adminUrl: `/admin/submission/${submission.id}/overview`,
      };
    });

    return {
      mode,
      totalResults: submissions.length,
      submissions: processedSubmissions,
      filters: {
        studentId,
        submissionType,
        withHighlights,
        recent,
        limit,
      },
    };
  }

  /**
   * Analyze content structure and richness
   * Ported from find-rich-content-assignments.js script
   */
  private analyzeContent(content: any): {
    type: string;
    hasHighlights: boolean;
    nodeCount: number;
    structure: string;
    richness: string;
  } {
    if (!content) {
      return {
        hasHighlights: false,
        nodeCount: 0,
        type: 'empty',
        structure: 'Empty content',
        richness: 'invalid',
      };
    }

    try {
      let parsedContent = content;

      // Handle string content
      if (typeof content === 'string') {
        try {
          parsedContent = JSON.parse(content);
        } catch {
          return {
            hasHighlights: false,
            nodeCount: content.length > 0 ? 1 : 0,
            type: 'string',
            structure: `String content (${content.length} chars)`,
            richness: content.length > 10 ? 'plain' : 'invalid',
          };
        }
      }

      // Check for highlights/comments
      const contentStr = JSON.stringify(parsedContent);
      const hasHighlights =
        contentStr.includes('"type":"comment"') ||
        contentStr.includes('"highlight"') ||
        contentStr.includes('data-highlight') ||
        contentStr.includes('comment-marker');

      // Analyze structure
      let nodeCount = 0;
      let structure = '';
      let contentType = 'unknown';

      if (Array.isArray(parsedContent)) {
        nodeCount = parsedContent.length;
        contentType = 'slate-nodes';

        // Check if it's Slate.js format
        const hasSlateNodes = parsedContent.some(
          (node) =>
            node &&
            typeof node === 'object' &&
            ('type' in node || 'children' in node),
        );

        if (hasSlateNodes) {
          structure = `Array of Slate.js nodes (${nodeCount} nodes)`;
        } else {
          structure = `Array content (${nodeCount} items)`;
        }
      } else if (typeof parsedContent === 'object') {
        const keys = Object.keys(parsedContent);
        nodeCount = keys.length;
        contentType = 'object';
        structure = `Object with ${nodeCount} properties`;
      } else {
        nodeCount = 1;
        contentType = typeof parsedContent;
        structure = `${contentType} content`;
      }

      // Determine richness
      let richness = 'invalid';
      if (hasHighlights) {
        richness = 'rich';
      } else if (nodeCount > 0) {
        richness = 'plain';
      }

      return {
        type: contentType,
        hasHighlights,
        nodeCount,
        structure,
        richness,
      };
    } catch (error) {
      return {
        hasHighlights: false,
        nodeCount: 0,
        type: 'invalid',
        structure: `Parse error: ${error.message}`,
        richness: 'invalid',
      };
    }
  }

  // =============================================================================
  // HELPER METHODS FOR ENHANCED ADMIN FEEDBACK DATA
  // =============================================================================

  /**
   * Generate comment-like structures from feedback knowledge points
   */
  private generateCommentsFromFeedback(feedbackKnowledgePoints: any[]): Array<{
    id: number;
    text: string;
    author: {
      id: number;
      name: string;
      type: 'STUDENT' | 'COACH' | 'AI' | 'ADMIN';
    };
    knowledgePointId?: number;
    sequenceOfText?: string;
    status: 'ACTIVE' | 'RESOLVED' | 'ARCHIVED';
    createdAt: string;
    updatedAt?: string;
  }> {
    return feedbackKnowledgePoints.map((kp) => ({
      id: kp.id,
      text: kp.feedback,
      author: {
        id: 0, // System generated
        name:
          kp.feedbackKnowledgePointSource?.feedbackKnowledgePointSource || 'AI',
        type: this.mapFeedbackSourceToAuthorType(
          kp.feedbackKnowledgePointSource?.feedbackKnowledgePointSource,
        ),
      },
      knowledgePointId: kp.knowledgePoint?.id,
      sequenceOfText: kp.sequenceOfText,
      status: 'ACTIVE',
      createdAt: new Date().toISOString(), // Placeholder - actual creation time not tracked
      updatedAt: undefined,
    }));
  }

  /**
   * Extract comments from Slate.js rawContent structure
   */
  private extractCommentsFromRawContent(
    nodes: any[],
    depth = 0,
    availableKnowledgePoints: any[] = [],
  ): Array<{
    id: string;
    text: string;
    author: {
      id: number;
      name: string;
      type: 'STUDENT' | 'COACH' | 'AI' | 'ADMIN';
    };
    knowledgePointId?: number;
    knowledgePoint?: {
      id: number;
      code: string;
      knowledgePointName: string;
      knowledgePointClassification?: {
        id: number;
        code: string;
        knowledgePointClassificationName: string;
        order: number;
      };
    };
    sequenceOfText?: string;
    status: 'ACTIVE' | 'RESOLVED' | 'ARCHIVED';
    createdAt: string;
    updatedAt?: string;
  }> {
    // Prevent infinite recursion
    if (depth > 10 || !Array.isArray(nodes)) {
      return [];
    }

    const comments = [];

    try {
      for (const node of nodes) {
        if (!node || typeof node !== 'object') {
          continue;
        }

        // Check if this node is a comment
        if (
          node.type === 'comment' &&
          typeof node.commentText === 'string' &&
          node.commentText.trim()
        ) {
          // Determine author type based on source
          let authorType: 'STUDENT' | 'COACH' | 'AI' | 'ADMIN' = 'AI';
          let authorName = 'AI';

          if (typeof node.source === 'number') {
            switch (node.source) {
              case 1:
                authorType = 'AI';
                authorName = 'AI';
                break;
              case 2:
                authorType = 'COACH';
                authorName = 'Coach';
                break;
              case 3:
                authorType = 'ADMIN';
                authorName = 'Admin';
                break;
              default:
                authorType = 'AI';
                authorName = 'AI';
            }
          }

          // Parse knowledge point ID and find full knowledge point details
          const knowledgePointId = node.knowledgePointId
            ? parseInt(node.knowledgePointId.toString(), 10)
            : undefined;
          const knowledgePoint = knowledgePointId
            ? availableKnowledgePoints.find((kp) => kp.id === knowledgePointId)
            : undefined;

          // DEBUG: Log knowledge point lookup attempts
          if (knowledgePointId && !knowledgePoint) {
            console.log(
              `[DEBUG] Knowledge point ID ${knowledgePointId} not found in availableKnowledgePoints`,
            );
            console.log(
              `[DEBUG] Available KP IDs: [${availableKnowledgePoints.map((kp) => kp.id).join(', ')}]`,
            );
            console.log(
              `[DEBUG] Total available KPs: ${availableKnowledgePoints.length}`,
            );
          }

          comments.push({
            id: node.id?.toString() || `comment-${Date.now()}-${Math.random()}`,
            text: node.commentText.trim(),
            author: {
              id: 0,
              name: authorName,
              type: authorType,
            },
            knowledgePoint: knowledgePoint
              ? {
                  id: knowledgePoint.id,
                  code: knowledgePoint.code || '',
                  knowledgePointName:
                    knowledgePoint.knowledgePointName ||
                    knowledgePoint.name ||
                    '',
                  knowledgePointClassification:
                    knowledgePoint.knowledgePointClassification
                      ? {
                          id:
                            knowledgePoint.knowledgePointClassification.id || 0,
                          code:
                            knowledgePoint.knowledgePointClassification.code ||
                            '',
                          knowledgePointClassificationName:
                            knowledgePoint.knowledgePointClassification
                              .knowledgePointClassificationName ||
                            knowledgePoint.knowledgePointClassification.name ||
                            '',
                          order:
                            knowledgePoint.knowledgePointClassification.order ||
                            0,
                        }
                      : undefined,
                }
              : undefined,
            sequenceOfText:
              typeof node.sequenceOfText === 'string'
                ? node.sequenceOfText
                : undefined,
            status: 'ACTIVE',
            createdAt: new Date().toISOString(),
            updatedAt: undefined,
            // DEBUG: Verify enhanced backend deployment is active
            _debugEnhancedBackend: 'v2.0-enhanced-kp-data-2025-09-17',
          });
        }

        // Recursively process children
        if (Array.isArray(node.children)) {
          const childComments = this.extractCommentsFromRawContent(
            node.children,
            depth + 1,
            availableKnowledgePoints,
          );
          comments.push(...childComments);
        }
      }
    } catch (error) {
      console.error('Error extracting comments from rawContent:', error);
    }

    return comments;
  }

  /**
   * Generate enhanced comments from both feedback knowledge points and rawContent
   */
  private generateEnhancedComments(
    feedbackKnowledgePoints: any[],
    rawContent: any,
    availableKnowledgePoints: any[] = [],
  ): Array<{
    id: number | string;
    text: string;
    author: {
      id: number;
      name: string;
      type: 'STUDENT' | 'COACH' | 'AI' | 'ADMIN';
    };
    knowledgePointId?: number;
    sequenceOfText?: string;
    status: 'ACTIVE' | 'RESOLVED' | 'ARCHIVED';
    createdAt: string;
    updatedAt?: string;
  }> {
    const comments = [];

    // 1. Add AI comments from feedbackKnowledgePoints
    const aiComments = feedbackKnowledgePoints.map((kp) => {
      // DEBUG: Log AI comment knowledge point processing
      if (kp.knowledgePoint?.id && !kp.knowledgePoint?.knowledgePointName) {
        console.log(
          `[DEBUG] AI comment KP ${kp.knowledgePoint.id} missing knowledgePointName`,
        );
        console.log(
          `[DEBUG] AI KP object:`,
          JSON.stringify(kp.knowledgePoint, null, 2),
        );
      }

      return {
        id: kp.id,
        text: kp.feedback,
        author: {
          id: 0,
          name:
            kp.feedbackKnowledgePointSource?.feedbackKnowledgePointSource ||
            'AI',
          type: this.mapFeedbackSourceToAuthorType(
            kp.feedbackKnowledgePointSource?.feedbackKnowledgePointSource,
          ),
        },
        knowledgePoint: kp.knowledgePoint, // Full knowledge point object from feedbackKnowledgePoints
        sequenceOfText: kp.sequenceOfText,
        status: 'ACTIVE' as const,
        createdAt: new Date().toISOString(),
        updatedAt: undefined,
        // DEBUG: Verify enhanced backend deployment is active
        _debugEnhancedBackend: 'v2.0-enhanced-kp-data-2025-09-17',
      };
    });

    comments.push(...aiComments);

    // 2. Add coach comments from rawContent
    if (rawContent && Array.isArray(rawContent)) {
      const coachComments = this.extractCommentsFromRawContent(
        rawContent,
        0,
        availableKnowledgePoints,
      );
      comments.push(...coachComments);
    }

    return comments;
  }

  /**
   * Generate enhanced feedback knowledge points that include coach comments
   */
  private generateEnhancedFeedbackKnowledgePoints(
    feedbackKnowledgePoints: any[],
    rawContent: any,
    availableKnowledgePoints: any[] = [],
  ): any[] {
    const enhancedPoints = [...feedbackKnowledgePoints];

    // Extract coach comments from rawContent and create knowledge point entries
    if (rawContent && Array.isArray(rawContent)) {
      const coachComments = this.extractCommentsFromRawContent(rawContent);

      coachComments.forEach((comment, index) => {
        if (comment.knowledgePointId) {
          // Find the knowledge point details
          const knowledgePoint = availableKnowledgePoints.find(
            (kp) => kp.id === comment.knowledgePointId,
          );

          if (knowledgePoint) {
            // Create a feedback knowledge point entry for the coach comment
            enhancedPoints.push({
              id: `coach-${comment.id}-${index}`,
              knowledgePoint: {
                id: knowledgePoint.id,
                code: knowledgePoint.code,
                knowledgePointName: knowledgePoint.knowledgePointName,
                knowledgePointClassification:
                  knowledgePoint.knowledgePointClassification,
                order: knowledgePoint.order || 0,
              },
              feedbackType: {
                id: 3,
                code: 'COACH_FEEDBACK',
                feedbackType: 'COACH_FEEDBACK',
              },
              feedbackKnowledgePointSource: {
                id: 2,
                code: 'COACH',
                feedbackKnowledgePointSource: 'COACH',
              },
              feedback: comment.text,
              sequenceOfText: comment.sequenceOfText || '',
              paragraphNumber: 0,
              grade: 5, // Default neutral grade for coach comments
            });
          }
        }
      });
    }

    return enhancedPoints;
  }

  /**
   * Map feedback source to author type
   */
  private mapFeedbackSourceToAuthorType(
    source?: string,
  ): 'STUDENT' | 'COACH' | 'AI' | 'ADMIN' {
    switch (source?.toLowerCase()) {
      case 'coach':
      case 'manual':
        return 'COACH';
      case 'admin':
      case 'administrator':
        return 'ADMIN';
      case 'student':
        return 'STUDENT';
      case 'ai':
      case 'automatic':
      default:
        return 'AI';
    }
  }

  /**
   * Generate flag data from submission
   */
  private generateFlagsFromSubmission(submission: any): Array<{
    type:
      | 'PLAGIARISM'
      | 'READY_TO_PUBLISH'
      | 'PUBLISHING_DENIED'
      | 'QUALITY_CONCERN';
    status: boolean;
    reason?: string;
    setBy: {
      id: number;
      name: string;
      type: 'COACH' | 'ADMIN' | 'SYSTEM';
    };
    setAt: string;
    resolvedAt?: string;
    resolutionNotes?: string;
  }> {
    const flags: any[] = [];

    // Plagiarism flag
    if (submission.plagiarized) {
      flags.push({
        type: 'PLAGIARISM',
        status: true,
        reason: 'Submission flagged for plagiarism review',
        setBy: {
          id: 0,
          name: 'System',
          type: 'SYSTEM',
        },
        setAt:
          submission.plagiarizedDate || submission.submissionAt.toISOString(),
        resolvedAt: undefined,
        resolutionNotes: undefined,
      });
    }

    // Ready to publish flag
    if (submission.readyToBePublished) {
      flags.push({
        type: 'READY_TO_PUBLISH',
        status: true,
        reason: 'Submission marked ready for publication',
        setBy: {
          id: 0,
          name: 'Coach',
          type: 'COACH',
        },
        setAt:
          submission.readyToBePublishedAt?.toISOString() ||
          submission.submissionAt.toISOString(),
        resolvedAt: undefined,
        resolutionNotes: undefined,
      });
    }

    // Publishing denied flag
    if (submission.publishingDenied) {
      flags.push({
        type: 'PUBLISHING_DENIED',
        status: true,
        reason: 'Student declined to publish submission',
        setBy: {
          id: submission.student?.id || 0,
          name: 'Student',
          type: 'COACH',
        },
        setAt:
          submission.publishingDeniedAt?.toISOString() ||
          submission.submissionAt.toISOString(),
        resolvedAt: undefined,
        resolutionNotes: undefined,
      });
    }

    return flags;
  }

  /**
   * Determine current processing stage
   */
  private determineProcessingStage(
    submission: any,
  ): 'SUBMITTED' | 'PROCESSING' | 'FEEDBACK_GENERATED' | 'GRADED' | 'RETURNED' {
    if (submission.processing) {
      return 'PROCESSING';
    }

    if (submission.feedbackComplete) {
      return 'RETURNED';
    }

    if (
      submission.feedbackKnowledgePoints?.length > 0 ||
      submission.feedbackGrades?.length > 0
    ) {
      return 'GRADED';
    }

    if (!submission.processing && submission.submissionAt) {
      return 'FEEDBACK_GENERATED';
    }

    return 'SUBMITTED';
  }

  /**
   * Determine next action needed
   */
  private determineNextAction(submission: any): string | undefined {
    if (submission.processing) {
      return 'Processing in progress';
    }

    if (submission.feedbackComplete && !submission.readyToBePublished) {
      return 'Awaiting publication decision';
    }

    if (submission.plagiarized) {
      return 'Plagiarism review required';
    }

    if (!submission.feedbackComplete) {
      return 'Feedback generation pending';
    }

    return undefined;
  }

  /**
   * Calculate individual assignment coach feedback timing
   * @param submittedAt - When student submitted (feedback period started)
   * @param gradedAt - When coach provided feedback
   * @param feedbackDueAt - When feedback was due
   * @param turnAroundTimeHours - Turnaround time in hours
   * @returns Individual assignment feedback timing
   */
  private calculateIndividualCoachFeedbackTiming(
    submittedAt: Date | null,
    gradedAt: Date | null,
    feedbackDueAt: Date | null,
    turnAroundTimeHours: number,
    feedbackClosed: boolean = false,
    feedbackClosedAt: Date | null = null,
    now: Date = new Date(),
  ): {
    feedbackPeriodStartedAt: string | null;
    turnaroundDaysAvailable: number;
    isOnTime: boolean | null;
    daysRemaining?: number;
    feedbackClosed: boolean;
    feedbackClosedAt: string | null;
  } {
    const turnaroundDaysAvailable = turnAroundTimeHours / 24; // Convert hours to days

    if (!submittedAt) {
      // No submission yet, no feedback period started
      return {
        feedbackPeriodStartedAt: null,
        turnaroundDaysAvailable,
        isOnTime: null,
        feedbackClosed,
        feedbackClosedAt: feedbackClosedAt?.toISOString() || null,
      };
    }

    const feedbackPeriodStartedAt = submittedAt.toISOString();

    if (!gradedAt) {
      // Not graded yet, calculate days remaining
      if (feedbackDueAt) {
        const timeRemaining = feedbackDueAt.getTime() - now.getTime();
        const daysRemaining = timeRemaining / (1000 * 60 * 60 * 24);

        return {
          feedbackPeriodStartedAt,
          turnaroundDaysAvailable,
          isOnTime: null, // Can't determine until graded
          daysRemaining: Math.max(0, Math.round(daysRemaining * 100) / 100),
          feedbackClosed,
          feedbackClosedAt: feedbackClosedAt?.toISOString() || null,
        };
      } else {
        return {
          feedbackPeriodStartedAt,
          turnaroundDaysAvailable,
          isOnTime: null,
          feedbackClosed,
          feedbackClosedAt: feedbackClosedAt?.toISOString() || null,
        };
      }
    }

    // Graded - determine if it was on time
    if (feedbackDueAt) {
      const isOnTime = gradedAt <= feedbackDueAt;
      return {
        feedbackPeriodStartedAt,
        turnaroundDaysAvailable,
        isOnTime,
        feedbackClosed,
        feedbackClosedAt: feedbackClosedAt?.toISOString() || null,
      };
    } else {
      // No feedback due date available, cannot determine if on time
      return {
        feedbackPeriodStartedAt,
        turnaroundDaysAvailable,
        isOnTime: null, // Cannot determine without due date
        feedbackClosed,
        feedbackClosedAt: feedbackClosedAt?.toISOString() || null,
      };
    }
  }

  /**
   * Calculate coach feedback timing metrics based on turnaround time (DEPRECATED - for aggregate data)
   * @param studentSubmissions - Array of student submissions
   * @param coachFeedback - Array of coach feedback submissions
   * @param turnAroundTimeHours - Assignment turnaround time in hours
   * @returns Coach feedback timing metrics
   */
  private calculateCoachFeedbackTiming(
    studentSubmissions: any[],
    coachFeedback: any[],
    turnAroundTimeHours: number,
  ): {
    averageDaysTaken: number;
    onTimeBasedOnTurnaround: number; // percentage
    averageDaysEarlyLate: number; // positive = late, negative = early
    feedbackCompletedCount: number;
    totalFeedbackExpected: number;
  } {
    if (studentSubmissions.length === 0 || coachFeedback.length === 0) {
      return {
        averageDaysTaken: 0,
        onTimeBasedOnTurnaround: 0,
        averageDaysEarlyLate: 0,
        feedbackCompletedCount: 0,
        totalFeedbackExpected: studentSubmissions.length,
      };
    }

    // Find the latest student submission (when student completed their work)
    const latestStudentSubmission = studentSubmissions.reduce(
      (latest, current) =>
        new Date(current.submissionAt) > new Date(latest.submissionAt)
          ? current
          : latest,
    );

    const feedbackTimings: {
      daysTaken: number;
      isOnTime: boolean;
      daysEarlyLate: number;
    }[] = [];

    // Calculate timing for each coach feedback submission
    coachFeedback.forEach((feedback) => {
      const studentCompletionTime = new Date(
        latestStudentSubmission.submissionAt,
      );
      const feedbackTime = new Date(feedback.submissionAt);

      // Calculate days taken (in fractional days)
      const timeDiffMs =
        feedbackTime.getTime() - studentCompletionTime.getTime();
      const daysTaken = timeDiffMs / (1000 * 60 * 60 * 24);

      // Calculate available days (convert hours to days)
      const availableDays = turnAroundTimeHours / 24;

      // Determine if on time and days early/late
      const daysEarlyLate = daysTaken - availableDays; // positive = late, negative = early
      const isOnTime = daysEarlyLate <= 0;

      feedbackTimings.push({
        daysTaken: Math.max(0, daysTaken), // Ensure non-negative
        isOnTime,
        daysEarlyLate,
      });
    });

    // Calculate averages
    const averageDaysTaken =
      feedbackTimings.length > 0
        ? feedbackTimings.reduce((sum, timing) => sum + timing.daysTaken, 0) /
          feedbackTimings.length
        : 0;

    const onTimeCount = feedbackTimings.filter(
      (timing) => timing.isOnTime,
    ).length;
    const onTimePercentage =
      feedbackTimings.length > 0
        ? Math.round((onTimeCount / feedbackTimings.length) * 100)
        : 0;

    const averageDaysEarlyLate =
      feedbackTimings.length > 0
        ? feedbackTimings.reduce(
            (sum, timing) => sum + timing.daysEarlyLate,
            0,
          ) / feedbackTimings.length
        : 0;

    return {
      averageDaysTaken: Math.round(averageDaysTaken * 100) / 100, // Round to 2 decimal places
      onTimeBasedOnTurnaround: onTimePercentage,
      averageDaysEarlyLate: Math.round(averageDaysEarlyLate * 100) / 100, // Round to 2 decimal places
      feedbackCompletedCount: coachFeedback.length,
      totalFeedbackExpected: studentSubmissions.length,
    };
  }

  /**
   * Calculate individual submission timing information
   * @param submission - The submission to calculate timing for
   * @param assignment - The assignment with timing constraints
   * @param studentSubmissions - Array of student submissions (for coach feedback timing reference)
   * @returns Individual submission timing information
   */
  private calculateIndividualSubmissionTiming(
    submission: any,
    assignment: any,
    studentSubmissions: any[],
  ): {
    completedOnTime: boolean;
    daysCompletedEarlyLate: number; // Negative = early, positive = late
  } {
    const submissionTime = new Date(submission.submissionAt);
    let deadlineTime: Date | null = null;

    // Determine deadline based on submission type
    const isStudentSubmission =
      submission.submissionType.submissionTypeUsageType.id ===
      SUBMISSION_TYPE_USAGE_TYPE.DRAFT;

    if (isStudentSubmission) {
      // For student submissions, use assignment due date
      deadlineTime = assignment.dueDate ? new Date(assignment.dueDate) : null;
    } else {
      // For coach feedback, use turnaround time from latest student submission
      deadlineTime = this.calculateFeedbackDueDate(
        assignment,
        studentSubmissions,
      );
    }

    // Calculate timing metrics
    if (!deadlineTime) {
      // No deadline available, consider it on time
      return {
        completedOnTime: true,
        daysCompletedEarlyLate: 0,
      };
    }

    const timeDiffMs = submissionTime.getTime() - deadlineTime.getTime();
    const daysCompletedEarlyLate = timeDiffMs / (1000 * 60 * 60 * 24); // Convert to days

    const completedOnTime = daysCompletedEarlyLate <= 0;

    return {
      completedOnTime,
      daysCompletedEarlyLate: Math.round(daysCompletedEarlyLate * 100) / 100, // Round to 2 decimal places
    };
  }

  /**
   * Calculate the due date for coach feedback based on turnaround time
   * @param assignment - The assignment with timing constraints
   * @param studentSubmissions - Array of student submissions for timing reference
   * @returns Due date for coach feedback or null if no student submissions
   */
  private calculateFeedbackDueDate(
    assignment: any,
    studentSubmissions: any[],
  ): Date | null {
    // For coach feedback, use turnaround time from latest student submission
    if (studentSubmissions.length > 0) {
      const latestStudentSubmission = studentSubmissions.reduce(
        (latest, current) =>
          new Date(current.submissionAt) > new Date(latest.submissionAt)
            ? current
            : latest,
        studentSubmissions[0],
      );

      const studentCompletionTime = new Date(
        latestStudentSubmission.submissionAt,
      );
      const turnaroundMs = assignment.turnAroundTime * 60 * 60 * 1000; // Convert hours to milliseconds
      return new Date(studentCompletionTime.getTime() + turnaroundMs);
    }
    return null;
  }

  /**
   * Build assignment activity timeline
   * @param assignment - The assignment data
   * @param assignmentStatus - Assignment status with submission information
   * @param user - The user associated with the assignment
   * @param submittedAt - Submission date if available
   * @returns Array of activity entries sorted by date (most recent first)
   */
  private buildAssignmentActivity(
    assignment: any,
    assignmentStatus: any,
    user: any,
    submittedAt: Date | null,
  ): Array<{
    at: string;
    actor: string;
    type: string;
    details: string;
  }> {
    const activity: Array<{
      at: string;
      actor: string;
      type: string;
      details: string;
    }> = [];

    // Add assignment creation
    activity.push({
      at: assignment.createdAt.toISOString(),
      actor: 'System',
      type: 'created',
      details: 'Assignment created',
    });

    // Add submission if exists
    if (submittedAt && user) {
      activity.push({
        at: submittedAt.toISOString(),
        actor: `${user.firstName} ${user.lastName}`,
        type: 'submission',
        details: 'Assignment submitted',
      });
    }

    // Add feedback if exists
    if (assignmentStatus?.latestFeedback?.submissionAt) {
      activity.push({
        at: assignmentStatus.latestFeedback.submissionAt.toISOString(),
        actor: 'Coach',
        type: 'feedback',
        details: 'Feedback provided',
      });
    }

    // Sort activity by date (most recent first)
    activity.sort(
      (a, b) => new Date(b.at).getTime() - new Date(a.at).getTime(),
    );

    return activity;
  }

  /**
   * Map legacy feedback status strings to new status codes
   * This provides backward compatibility during transition
   */
  private mapLegacyFeedbackStatus(legacyStatus: string): CoachStatusCode {
    const status = legacyStatus?.toLowerCase() || '';

    if (status.includes('graded on time') || status.includes('on time')) {
      return COACH_STATUS_CODES.GRADED_ON_TIME;
    }
    if (status.includes('graded late') || status.includes('late')) {
      return COACH_STATUS_CODES.GRADED_LATE;
    }
    if (status.includes('grading due soon') || status.includes('due soon')) {
      return COACH_STATUS_CODES.GRADING_DUE_SOON;
    }
    if (status.includes('grading overdue') || status.includes('overdue')) {
      return COACH_STATUS_CODES.GRADING_OVERDUE;
    }

    // Default fallback
    return COACH_STATUS_CODES.AWAITING_GRADING;
  }

  /**
   * Determines if feedback is actually complete based on data existence and submission state
   * This fixes data inconsistencies where feedbackComplete=false but feedback data exists
   */
  private async determineActualFeedbackComplete(submission: any): Promise<{
    isComplete: boolean;
    reason: string;
  }> {
    // If already marked as complete, return true
    if (submission.feedbackComplete) {
      return {
        isComplete: true,
        reason: 'Database field feedbackComplete is true',
      };
    }

    // Check if this is a feedback submission
    const isFeedbackSubmissionByUsageType =
      Number(submission.submissionType?.submissionTypeUsageType?.id) ===
      SUBMISSION_TYPE_USAGE_TYPE.FEEDBACK;
    const isFeedbackSubmissionByName =
      submission.submissionType?.submissionTypeName
        ?.toUpperCase()
        .includes('FEEDBACK');
    const isFeedbackSubmission =
      isFeedbackSubmissionByUsageType || isFeedbackSubmissionByName;

    // Only check for feedback data on feedback submissions
    if (!isFeedbackSubmission) {
      return {
        isComplete: submission.feedbackComplete,
        reason: 'DRAFT submission - no feedback expected',
      };
    }

    // Check if submission is closed - if not closed, feedback cannot be complete
    if (!submission.closed) {
      return {
        isComplete: false,
        reason:
          'Feedback submission is not closed - feedback cannot be complete until submission is closed',
      };
    }

    // Check if submission is still being processed
    if (submission.processing) {
      return {
        isComplete: false,
        reason: `Submission is still being processed (started at ${submission.processingStartedAt?.toISOString()})`,
      };
    }

    try {
      const [knowledgePointDtos, gradeDtos] = await Promise.all([
        this.feedbackKnowledgePointService.findAllBySubmission(submission.id),
        this.feedbackGradeService.findAllBySubmission(submission.id),
      ]);

      const hasKnowledgePoints = knowledgePointDtos?.length > 0;
      const hasGrades = gradeDtos?.length > 0;

      if (hasKnowledgePoints || hasGrades) {
        return {
          isComplete: true,
          reason: `Data inconsistency fixed - closed feedback submission has data (${knowledgePointDtos?.length || 0} knowledge points, ${gradeDtos?.length || 0} grades)`,
        };
      } else {
        return {
          isComplete: false,
          reason:
            'Closed feedback submission but no feedback data found (no knowledge points or grades)',
        };
      }
    } catch (error) {
      // If we can't check, use the original value
      return {
        isComplete: submission.feedbackComplete,
        reason: `Error checking feedback data: ${error.message}`,
      };
    }
  }
}
