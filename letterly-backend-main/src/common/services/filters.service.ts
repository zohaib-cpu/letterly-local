import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { AssignmentSearchDto } from '../../assignments/dto/assignment/assignment-search.dto';
import { AssignmentClassificationService } from '../../assignments/services/assignment/assignment-classification.service';
import { AssignmentProgressService } from '../../assignments/services/assignment/assignment-progress.service';
import { AssignmentStatusService } from '../../assignments/services/assignment/assignment-status.service';
import { AssignmentTypeService } from '../../assignments/services/assignment/assignment-type.service';
import { AssignmentService } from '../../assignments/services/assignment/assignment.service';
import { FeedbackTypeService } from '../../assignments/services/feedback/feedback-type.service';
import { KnowledgePointClassificationService } from '../../assignments/services/knowledge-point/knowledge-point-classification.service';
import { KnowledgePointService } from '../../assignments/services/knowledge-point/knowledge-point.service';
import { ReadingDifficultyLevelService } from '../../assignments/services/reading-difficulty-level/reading-difficulty-level.service';
import { RubricNameService } from '../../assignments/services/rubric/rubric-name.service';
import { SubmissionStatusTypeService } from '../../assignments/services/submission/submission-status-type.service';
import { SubmissionTypeUsageTypeService } from '../../assignments/services/submission/submission-type-usage-type.service';
import { SubmissionTypeService } from '../../assignments/services/submission/submission-type.service';
import { BookmarkTypeService } from '../../bookmarks/services/bookmark-type.service';
import { ClassTopicSearchDto } from '../../classes/dto/class-topic/class-topic-search.dto';
import { ClassTopicDto } from '../../classes/dto/class-topic/class-topic.dto';
import { ClassDto } from '../../classes/dto/class/classes.dto';
import { ClassTopicService } from '../../classes/services/class-topic.service';
import { ClassTypeService } from '../../classes/services/class-type.service';
import { ClassService } from '../../classes/services/classes.service';
import { PublicationTypeService } from '../../classes/services/publication-type.service';
import { StudentProgressService } from '../../classes/services/student-progress.service';
import { EventRecordTypeService } from '../../events/services/event-record-types.service';
import {
  getAssignmentSortTypeFilters,
  getClassesSortTypeFilters,
  getClassTopicSortTypeFilters,
} from '../../helpers/filters';
import { LanguageContext } from '../../languages/services/language-context.service';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { CoursesService } from '../../programs/services/courses.service';
import { SearchService } from '../../search/search.service';
import { RESOURCE_LIST } from '../../user/constants/resources-list.constant';
import { USER_LINK_STATUS } from '../../user/constants/user-link-status.constant';
import { UserLinkTypeService } from '../../user/services/user-link-type/user-link-type.service';
import { UserRoleTypeService } from '../../user/services/user-role-type/user-role-type.service';
import { UserTypeService } from '../../user/services/user-type/user-type.service';
import { CoachService } from '../../user/services/user/coach/coach.service';
import { StudentService } from '../../user/services/user/student/student.service';
import { UserContext } from '../../user/services/user/user-context.service';
import { Order } from '../constants/order.constant';
import { FilterCoachesDto } from '../dto/dynamic-filters/filter-coaches.dto';
import { EnumDto } from '../dto/enum.dto';
import { FiltersAdminDto } from '../dto/filters-admin.dto';
import { FiltersDto } from '../dto/filters.dto';
@Injectable()
export class FiltersService {
  constructor(
    private readonly languageContext: LanguageContext,
    private readonly userContext: UserContext,
    private readonly assignmentStatusService: AssignmentStatusService,
    private readonly assignmentProgressService: AssignmentProgressService,
    private readonly assignmentTypeService: AssignmentTypeService,
    private readonly classTypeService: ClassTypeService,
    private readonly classTopicService: ClassTopicService,
    private readonly studentProgressService: StudentProgressService,
    private readonly bookmarkTypeService: BookmarkTypeService,
    private readonly feedbackTypeService: FeedbackTypeService,
    private readonly submissionStatusTypeService: SubmissionStatusTypeService,
    private readonly submissionTypeService: SubmissionTypeService,
    private readonly submissionTypeUsageTypeService: SubmissionTypeUsageTypeService,
    private readonly knowledgePointClassificationService: KnowledgePointClassificationService,
    private readonly knowledgePointService: KnowledgePointService,
    private readonly rubricNameService: RubricNameService,
    private readonly userLinkTypeService: UserLinkTypeService,
    private readonly searchService: SearchService,
    private readonly eventRecordTypeService: EventRecordTypeService,
    private readonly assignmentService: AssignmentService,
    private readonly publicationTypeService: PublicationTypeService,
    private readonly assignmentClassificationService: AssignmentClassificationService,
    private readonly readingDifficultyLevelService: ReadingDifficultyLevelService,
    private readonly coachService: CoachService,
    private readonly studentService: StudentService,
    private readonly classService: ClassService,
    private readonly courseService: CoursesService,
    private readonly userTypeService: UserTypeService,
    private readonly userRoleTypeService: UserRoleTypeService,
  ) {}

  async findAll(organization?: OrganizationDto): Promise<FiltersDto> {
    const assignmentStatus = await this.assignmentStatusService.findAll();
    const organizationId = organization.id;

    // Remove the draft and feedback statuses and combine them
    const draftIds = assignmentStatus
      .filter((status) => status.name.startsWith('DRAFT'))
      .map((status) => status.id);

    const feedbackIds = assignmentStatus
      .filter((status) => status.name.startsWith('FEEDBACK'))
      .map((status) => status.id);

    const normalizedAssignmentStatus = [
      { id: draftIds, name: 'DRAFT', display: 'Draft' },
      { id: feedbackIds, name: 'FEEDBACK', display: 'Feedback' },
      ...assignmentStatus.filter(
        (status) =>
          !status.name.startsWith('DRAFT') &&
          !status.name.startsWith('FEEDBACK'),
      ),
    ];

    const lessons: EnumDto[] = (
      await this.classTopicService.findAllLessonsEnumsForStudent(
        organization,
        new ClassTopicSearchDto(),
      )
    ).data.map((lesson) => ({
      id: lesson.id,
      code: lesson.title,
      name: lesson.title,
      display: lesson.title,
    }));

    const data = {
      publicationType: (
        await this.publicationTypeService.findAll({
          take: 1000,
          skip: 0,
          order: Order.ASC,
        })
      ).data.map((publicationType) => ({
        id: publicationType.id,
        code: publicationType.publicationType,
        name: publicationType.publicationType,
        display:
          publicationType.publicationType.charAt(0) +
          publicationType.publicationType.slice(1).toLowerCase(),
      })),
      globalSearch: await this.searchService.getGlobalSearchFields(),
      lessons,
      assignments: {
        assignmentStatus: normalizedAssignmentStatus,
        assignmentProgress: await this.submissionStatusTypeService.findAll(),
        assignmentType: await this.assignmentTypeService.findAll(),
        assignmentClassification:
          await this.assignmentClassificationService.findAll(),
        readingDifficultyLevel:
          await this.readingDifficultyLevelService.findAll(),
        priority: [], // TODO: Needs details
      },
      coursesClassSelector: await this.courseService.findAllForFilters(),
      classes: {
        type: await this.classTypeService.findAll(organizationId),
        studentProgress:
          await this.studentProgressService.findAll(organizationId),
      },
      bookmarks: {
        type: await this.bookmarkTypeService.findAll(),
      },
      feedbacks: {
        type: await this.feedbackTypeService.findAll(),
      },
      submissions: {
        statusType: await this.submissionStatusTypeService.findAll(),
        submissionType: await this.submissionTypeService.findAll(),
        submissionUsageType:
          await this.submissionTypeUsageTypeService.findAll(),
      },
      knowledgePoints: {
        classification:
          await this.knowledgePointClassificationService.findAll(),
        knowledgePoint: await this.knowledgePointService.findAll(),
      },
      rubric: {
        name: await this.rubricNameService.findAllForFilters(organization),
      },
      userLinkTypes: (
        await this.userLinkTypeService.findAll(
          {
            take: 1000,
            skip: 0,
            order: Order.ASC,
          },
          true,
        )
      ).data,
      userLinkStatus: Object.keys(USER_LINK_STATUS)
        .filter((v) => isNaN(Number(v)))
        .map((status) => ({
          id: USER_LINK_STATUS[status],
          code: status,
          name: status,
          display: status.charAt(0) + status.slice(1).toLowerCase(),
        })),
      householdResources: Object.keys(RESOURCE_LIST)
        .filter((v) => isNaN(Number(v)))
        .map((resource) => ({
          id: RESOURCE_LIST[resource],
          code: resource,
          name: resource,
          display: resource.charAt(0) + resource.slice(1).toLowerCase(),
        })),
      eventRecordTypes: await this.eventRecordTypeService.findAll(),
      userLinkTypesParentsGuardians:
        await this.userLinkTypeService.getGuardiansAndParents(),
      userLinkTypesParentsGuardianStudent:
        await this.userLinkTypeService.getGuardiansAndParentsStudent(),
      assignmentSortType: getAssignmentSortTypeFilters(),
      classSortType: getClassesSortTypeFilters(),
      classTopicSortType: getClassTopicSortTypeFilters(),
    };

    return plainToInstance(FiltersDto, data, {
      excludeExtraneousValues: true,
    });
  }

  async findAllForCoach(
    organization?: OrganizationDto,
    classInstance?: ClassDto,
    classTopic?: ClassTopicDto,
  ): Promise<FiltersDto> {
    const assignmentStatus = await this.assignmentStatusService.findAll();

    // Remove the draft and feedback statuses and combine them
    const draftIds = assignmentStatus
      .filter((status) => status.name.startsWith('DRAFT'))
      .map((status) => status.id);

    const feedbackIds = assignmentStatus
      .filter((status) => status.name.startsWith('FEEDBACK'))
      .map((status) => status.id);

    const normalizedAssignmentStatus = [
      { id: draftIds, name: 'DRAFT', display: 'Draft' },
      { id: feedbackIds, name: 'FEEDBACK', display: 'Feedback' },
      ...assignmentStatus.filter(
        (status) =>
          !status.name.startsWith('DRAFT') &&
          !status.name.startsWith('FEEDBACK'),
      ),
    ];

    const lessons: EnumDto[] = (
      await this.classTopicService.findAllForCoach(
        organization,
        new ClassTopicSearchDto(),
        false,
      )
    ).data.map((lesson) => ({
      id: lesson.id,
      code: lesson.title,
      name: lesson.title,
      display: lesson.title,
    }));

    const assignments = (
      await this.assignmentService.findAllForCoach(
        organization,
        new AssignmentSearchDto(),
        false,
        classInstance,
        classTopic,
      )
    ).data;

    const { dueDateWeeksArray, studentsArray } = assignments.reduce(
      (acc, assignment) => {
        // Add due date week if not null and not already added
        if (
          assignment.dueDateWeek &&
          !acc.dueDateWeeks.has(assignment.dueDateWeek)
        ) {
          const week = assignment.dueDateWeek;
          acc.dueDateWeeks.add(week);
          acc.dueDateWeeksArray.push({
            id: week,
            code: week?.toString() || '',
            name: week?.toString() || '',
            display: week?.toString() || '',
          });
        }

        // Add student if not already added
        if (
          assignment.assignmentStatus.user &&
          !acc.students.has(assignment.assignmentStatus.user.id)
        ) {
          acc.students.add(assignment.assignmentStatus.user.id);
          acc.studentsArray.push({
            id: assignment.assignmentStatus.user.id,
            code: assignment.assignmentStatus.user.fullUserName,
            name: assignment.assignmentStatus.user.fullUserName,
            display: assignment.assignmentStatus.user.fullUserName,
          });
        }

        return acc;
      },
      {
        dueDateWeeks: new Set(),
        dueDateWeeksArray: [] as EnumDto[],
        students: new Set(),
        studentsArray: [] as EnumDto[],
      },
    );

    const data = {
      publicationType: (
        await this.publicationTypeService.findAll({
          take: 1000,
          skip: 0,
          order: Order.ASC,
        })
      ).data.map((publicationType) => ({
        id: publicationType.id,
        code: publicationType.publicationType,
        name: publicationType.publicationType,
        display:
          publicationType.publicationType.charAt(0) +
          publicationType.publicationType.slice(1).toLowerCase(),
      })),
      userLinkStatus: Object.keys(USER_LINK_STATUS)
        .filter((v) => isNaN(Number(v)))
        .map((status) => ({
          id: USER_LINK_STATUS[status],
          code: status,
          name: status,
          display: status.charAt(0) + status.slice(1).toLowerCase(),
        })),
      globalSearch: await this.searchService.getGlobalSearchFields(),
      assignments: {
        assignmentStatus: normalizedAssignmentStatus,
        assignmentProgress: await this.submissionStatusTypeService.findAll(),
        assignmentType: await this.assignmentTypeService.findAll(),
        lesson: lessons,
        dueDateWeek: dueDateWeeksArray,
        student: studentsArray,
        readingDifficultyLevel:
          await this.readingDifficultyLevelService.findAll(),
        assignmentClassification:
          await this.assignmentClassificationService.findAll(),
        priority: [], // TODO: Needs details
      },
      classes: {
        type: await this.classTypeService.findAll(organization?.id),
        studentProgress: await this.studentProgressService.findAll(
          organization?.id,
        ),
      },
      coursesClassSelector: await this.courseService.findAllForFilters(),
      bookmarks: {
        type: await this.bookmarkTypeService.findAll(),
      },
      feedbacks: {
        type: await this.feedbackTypeService.findAll(),
      },
      submissions: {
        statusType: await this.submissionStatusTypeService.findAll(),
        submissionType: await this.submissionTypeService.findAll(),
        submissionUsageType:
          await this.submissionTypeUsageTypeService.findAll(),
      },
      knowledgePoints: {
        classification:
          await this.knowledgePointClassificationService.findAll(),
        knowledgePoint: await this.knowledgePointService.findAll(),
      },
      rubric: {
        name: await this.rubricNameService.findAllForFilters(organization),
      },
      userLinkTypes: (
        await this.userLinkTypeService.findAll(
          {
            take: 1000,
            skip: 0,
            order: Order.ASC,
          },
          true,
        )
      ).data,
      householdResources: Object.keys(RESOURCE_LIST)
        .filter((v) => isNaN(Number(v)))
        .map((resource) => ({
          id: RESOURCE_LIST[resource],
          code: resource,
          name: resource,
          display: resource.charAt(0) + resource.slice(1).toLowerCase(),
        })),
      eventRecordTypes: await this.eventRecordTypeService.findAll(),
      userLinkTypesParentsGuardians:
        await this.userLinkTypeService.getGuardiansAndParents(),
      userLinkTypesParentsGuardianStudent:
        await this.userLinkTypeService.getGuardiansAndParentsStudent(),
    };

    return plainToInstance(FiltersDto, data, {
      excludeExtraneousValues: true,
    });
  }

  async findAllForAdmin(
    organization?: OrganizationDto,
    includeInactive: boolean = true,
  ): Promise<FiltersAdminDto> {
    const coaches = organization
      ? (
          await this.coachService.findAllFilters(organization, {
            ...new FilterCoachesDto(),
            page: 1,
            skip: 0,
            take: 10000,
          })
        ).data
      : [];

    const students = organization
      ? (await this.studentService.findAllForFilters(organization)).data
      : [];

    const classes = organization
      ? (await this.classService.findAllForFilters(organization)).data
      : [];

    const classesWithProgramCourse = organization
      ? await this.classService.findAllForFiltersWithProgramCourse(
          organization,
          includeInactive || true,
        )
      : [];

    const lessons = organization
      ? (await this.classTopicService.findAllForFilters(organization)).data
      : [];

    const assignmentStatus = await this.assignmentStatusService.findAll();

    // Remove the draft and feedback statuses and combine them
    const draftIds = assignmentStatus
      .filter((status) => status.name.startsWith('DRAFT'))
      .map((status) => status.id);

    const feedbackIds = assignmentStatus
      .filter((status) => status.name.startsWith('FEEDBACK'))
      .map((status) => status.id);

    const normalizedAssignmentStatus = [
      { id: draftIds, name: 'DRAFT', display: 'Draft' },
      { id: feedbackIds, name: 'FEEDBACK', display: 'Feedback' },
      ...assignmentStatus.filter(
        (status) =>
          !status.name.startsWith('DRAFT') &&
          !status.name.startsWith('FEEDBACK'),
      ),
    ];

    const currentUserType = this.userContext.getUserTypeId();

    const userTypes = await this.userTypeService.findAll({
      take: 10000,
      skip: 0,
      order: Order.ASC,
      userType: currentUserType ? Number(currentUserType) : undefined,
    });

    const userRoleTypes = await this.userRoleTypeService.findAll({
      take: 10000,
      skip: 0,
      order: Order.ASC,
    });

    const data = {
      coursesClassSelector: await this.courseService.findAllForFilters(),
      userLinkStatus: Object.keys(USER_LINK_STATUS)
        .filter((v) => isNaN(Number(v)))
        .map((status) => ({
          id: USER_LINK_STATUS[status],
          code: status,
          name: status,
          display: status.charAt(0) + status.slice(1).toLowerCase(),
        })),
      coaches: [
        {
          id: 0,
          code: 'No Coach',
          name: 'No Coach',
          display: 'No Coach',
        },
        ...coaches.map((coach) => ({
          id: coach.id,
          code: coach.fullUserName,
          name: coach.fullUserName,
          display: coach.fullUserName,
        })),
      ],
      students: students.map((student) => ({
        id: student.id,
        code: student.fullUserName,
        name: student.fullUserName,
        display: student.fullUserName,
      })),
      classes: classes.map((classItem) => ({
        id: classItem.id,
        code: classItem.className,
        name: classItem.className,
        display: classItem.className,
      })),
      classesWithProgramCourse: classesWithProgramCourse,
      lessons: lessons.map((lesson) => ({
        id: lesson.id,
        code: lesson.title,
        name: lesson.title,
        display: lesson.title,
      })),
      assignmentStatus: normalizedAssignmentStatus,
      submissionUsageType: await this.submissionTypeUsageTypeService.findAll(),
      userTypes: userTypes.data.map((userType) => ({
        id: userType.id,
        code: userType.userType,
        name: userType.userType,
        display: userType.userType,
      })),
      userRoleTypes: [
        {
          id: 0,
          code: 'NO_ROLE_ASSIGNED',
          name: 'No Role Assigned',
          display: 'No Role Assigned',
        },
        ...userRoleTypes.data.map((userRoleType) => ({
          id: userRoleType.id,
          code: userRoleType.roleTypeCode,
          name: userRoleType.roleTypeName,
          display: userRoleType.roleTypeName,
        })),
      ],
    };

    const result = plainToInstance(FiltersAdminDto, data, {
      excludeExtraneousValues: true,
    });

    return result;
  }
}
