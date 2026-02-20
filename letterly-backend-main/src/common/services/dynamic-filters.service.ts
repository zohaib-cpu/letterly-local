import { Injectable } from '@nestjs/common';
import { AssignmentSearchDto } from '../../assignments/dto/assignment/assignment-search.dto';
import { AssignmentClassificationService } from '../../assignments/services/assignment/assignment-classification.service';
import { AssignmentService } from '../../assignments/services/assignment/assignment.service';
import { KnowledgePointClassificationService } from '../../assignments/services/knowledge-point/knowledge-point-classification.service';
import { ClassTopicSearchDto } from '../../classes/dto/class-topic/class-topic-search.dto';
import { ClassTopicService } from '../../classes/services/class-topic.service';
import { ClassService } from '../../classes/services/classes.service';
import { paginate } from '../../helpers/paginate';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { CoursesService } from '../../programs/services/courses.service';
import { CoachService } from '../../user/services/user/coach/coach.service';
import { StudentService } from '../../user/services/user/student/student.service';
import { FilterAssignmentsDto } from '../dto/dynamic-filters/filter-assignments.dto';
import { FilterClassesDto } from '../dto/dynamic-filters/filter-classes.dto';
import { FilterCoachesDto } from '../dto/dynamic-filters/filter-coaches.dto';
import { FilterCoursesDto } from '../dto/dynamic-filters/filter-courses.dto';
import { FilterLessonsDto } from '../dto/dynamic-filters/filter-lessons.dto';
import { EnumDto } from '../dto/enum.dto';
import { PageFetchWithSearchDto } from '../dto/page-fetch-with-search.dto';
import { PageMetaDto } from '../dto/page-meta.dto';
import { PageDto } from '../dto/page.dto';

@Injectable()
export class DynamicFiltersService {
  constructor(
    private readonly classService: ClassService,
    private readonly classTopicService: ClassTopicService,
    private readonly assignmentService: AssignmentService,
    private readonly studentService: StudentService,
    private readonly coachService: CoachService,
    private readonly coursesService: CoursesService,
    private readonly knowledgePointClassificationService: KnowledgePointClassificationService,
    private readonly assignmentClassificationService: AssignmentClassificationService,
  ) {}

  async findAllClasses(
    organization: OrganizationDto,
    pageOptionsDto: FilterClassesDto,
  ): Promise<PageDto<EnumDto>> {
    const classes = await this.classService.findAllForFilters(
      organization,
      pageOptionsDto,
    );

    const classEnums: EnumDto[] = classes.data.map((classItem) => ({
      id: classItem.id,
      name: classItem.className,
      display: classItem.className,
    }));

    return new PageDto(EnumDto, classEnums, classes.meta);
  }

  async findAllCourses(
    organization: OrganizationDto,
    pageOptionsDto: FilterCoursesDto,
  ): Promise<PageDto<EnumDto>> {
    const courses = await this.coursesService.findAllCoursesForFilters(
      organization,
      pageOptionsDto,
    );

    const courseEnums: EnumDto[] = courses.map((courseItem) => ({
      id: courseItem.id,
      name: courseItem.name,
      display: courseItem.display,
    }));

    return new PageDto(
      EnumDto,
      courseEnums,
      new PageMetaDto({ itemCount: courseEnums.length, pageOptionsDto }),
    );
  }

  async findAllLessons(
    organization: OrganizationDto,
    pageOptionsDto: FilterLessonsDto,
  ): Promise<PageDto<EnumDto>> {
    const lessons = await this.classTopicService.findAllForFilters(
      organization,
      pageOptionsDto,
    );

    const lessonEnums: EnumDto[] = lessons.data.map((lessonItem) => ({
      id: lessonItem.id,
      name: lessonItem.title,
      display: lessonItem.title,
    }));

    return new PageDto(EnumDto, lessonEnums, lessons.meta);
  }

  async findAllAssignments(
    organization: OrganizationDto,
    pageOptionsDto: FilterAssignmentsDto,
  ): Promise<PageDto<EnumDto>> {
    const assignments = await this.assignmentService.findAllForFilters(
      organization,
      pageOptionsDto,
    );

    const assignmentEnums: EnumDto[] = assignments.data.map(
      (assignmentItem) => ({
        id: assignmentItem.id,
        name: assignmentItem.assignmentName,
        display: assignmentItem.assignmentName,
      }),
    );

    return new PageDto(EnumDto, assignmentEnums, assignments.meta);
  }

  async findAllCoaches(
    organization: OrganizationDto,
    pageOptionsDto: FilterCoachesDto,
  ): Promise<PageDto<EnumDto>> {
    const coaches = await this.coachService.findAllFilters(
      organization,
      pageOptionsDto,
    );
    let coachEnums = coaches.data.map((coachItem) => ({
      id: coachItem.id,
      name: coachItem.fullUserName,
      display: coachItem.fullUserName,
    }));

    if (pageOptionsDto.includeNoCoach) {
      coachEnums = [
        {
          id: 0,
          name: 'No Coach',
          display: 'No Coach',
        },
        ...coachEnums,
      ];
    }

    return new PageDto(EnumDto, coachEnums, coaches.meta);
  }

  async findAllStudents(
    organization: OrganizationDto,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<EnumDto>> {
    const students = await this.studentService.findForDynamicFilters(
      organization,
      pageOptionsDto,
    );

    const studentEnums: EnumDto[] = students.data.map((studentItem) => {
      return {
        id: studentItem.id,
        name: studentItem.fullUserName,
        display: studentItem.fullUserName,
      };
    });

    return new PageDto(EnumDto, studentEnums, students.meta);
  }

  // knowledge point classification
  async findAllKnowledgePointClassifications(
    organization: OrganizationDto,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<EnumDto>> {
    const knowledgePointClassifications =
      await this.knowledgePointClassificationService.adminFindAllClassifications(
        organization,
        pageOptionsDto,
      );

    const knowledgePointClassificationEnums: EnumDto[] =
      knowledgePointClassifications.data.map(
        (knowledgePointClassificationItem) => ({
          id: knowledgePointClassificationItem.id,
          name: knowledgePointClassificationItem.knowledgePointClassificationName,
          display:
            knowledgePointClassificationItem.knowledgePointClassificationName,
        }),
      );

    return new PageDto(
      EnumDto,
      knowledgePointClassificationEnums,
      knowledgePointClassifications.meta,
    );
  }

  // Allowed for admin and coach
  async findAllAssignmentClassifications(
    organization: OrganizationDto,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<EnumDto>> {
    const assignmentClassifications =
      await this.assignmentClassificationService.findAllForFilters(
        pageOptionsDto,
      );

    const assignmentClassificationEnums: EnumDto[] =
      assignmentClassifications.data.map((assignmentClassificationItem) => ({
        id: assignmentClassificationItem.id,
        name: assignmentClassificationItem.assignmentType,
        display: assignmentClassificationItem.assignmentType,
      }));

    return new PageDto(
      EnumDto,
      assignmentClassificationEnums,
      assignmentClassifications.meta,
    );
  }

  // Coach
  async findAllLessonsForCoach(
    organization: OrganizationDto,
    pageOptionsDto: AssignmentSearchDto,
  ): Promise<PageDto<EnumDto>> {
    const lessons =
      await this.assignmentService.findAllDataForCoachDynamicFilters(
        organization,
        { ...pageOptionsDto, take: 1000000, skip: 0 },
        'LESSON',
      );

    const lessonEnums: EnumDto[] = [
      ...new Set(
        lessons.data.map((lessonItem) =>
          JSON.stringify({
            id: lessonItem.classTopic.id,
            name: lessonItem.classTopic.title,
            display: lessonItem.classTopic.title,
          }),
        ),
      ),
    ].map((item) => JSON.parse(item));

    const lessonEnumsMeta = new PageMetaDto({
      itemCount: lessonEnums.length,
      pageOptionsDto,
    });

    return new PageDto(
      EnumDto,
      paginate(lessonEnums, pageOptionsDto),
      lessonEnumsMeta,
    );
  }

  async findAllStudentsForCoach(
    organization: OrganizationDto,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<EnumDto>> {
    const assignments =
      await this.assignmentService.findAllDataForCoachDynamicFilters(
        organization,
        { ...pageOptionsDto, take: 1000000, skip: 0 },
        'USER',
      );

    const studentEnums: EnumDto[] = [
      ...new Set(
        assignments.data.map((assignmentItem) =>
          JSON.stringify({
            id: assignmentItem.assignmentStatus.user.id,
            name: assignmentItem.assignmentStatus.user.fullUserName,
            display: assignmentItem.assignmentStatus.user.fullUserName,
          }),
        ),
      ),
    ].map((item) => JSON.parse(item));

    const studentEnumsMeta = new PageMetaDto({
      itemCount: studentEnums.length,
      pageOptionsDto,
    });

    return new PageDto(
      EnumDto,
      paginate(studentEnums, pageOptionsDto),
      studentEnumsMeta,
    );
  }

  async findAllWeekNumbersForCoach(
    organization: OrganizationDto,
    pageOptionsDto: AssignmentSearchDto,
  ): Promise<PageDto<EnumDto>> {
    const assignments =
      await this.assignmentService.findAllDataForCoachDynamicFilters(
        organization,
        { ...pageOptionsDto, take: 1000000, skip: 0 },
        'WEEK_NUMBER',
      );

    const weekNumberEnums: EnumDto[] = [
      ...new Set(
        assignments.data.map((assignmentItem) => assignmentItem.dueDateWeek),
      ),
    ].map((weekNumber) => ({
      id: weekNumber,
      name: weekNumber?.toString(),
      display: weekNumber?.toString(),
    }));

    const weekNumberEnumsMeta = new PageMetaDto({
      itemCount: weekNumberEnums.length,
      pageOptionsDto,
    });

    return new PageDto(
      EnumDto,
      paginate(weekNumberEnums, pageOptionsDto),
      weekNumberEnumsMeta,
    );
  }

  // Allowed for students
  // Get lessons
  async findAllLessonsForStudents(
    organization: OrganizationDto,
    pageOptionsDto: ClassTopicSearchDto,
  ): Promise<PageDto<EnumDto>> {
    const lessons = await this.classTopicService.findAllLessonsEnumsForStudent(
      organization,
      pageOptionsDto,
    );

    const lessonEnums: EnumDto[] = lessons.data.map((lessonItem) => ({
      id: lessonItem.id,
      name: lessonItem.title,
      display: lessonItem.title,
    }));

    return new PageDto(EnumDto, lessonEnums, lessons.meta);
  }
}
