import { Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { AssignmentService } from '../../assignments/services/assignment/assignment.service';
import { ClassService } from '../../classes/services/classes.service';
import { AdministratorDashboardDto } from '../dto/administrator-dashboard.dto';
import { OrganizationService } from '../../organizations/services/organization.service';
import { ClassTopicService } from '../../classes/services/class-topic.service';
import { UserService } from '../../user/services/user/user.service';
import { CoursesService } from '../../programs/services/courses.service';
import { ProgramsService } from '../../programs/services/programs.service';
import { HouseholdService } from '../../user/services/household/household.service';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { CacheManagerService } from '../../cache/cache.service';
@Injectable()
export class AdministratorService {
  private readonly cacheDuration = 3600;

  constructor(
    private readonly cacheManager: CacheManagerService,
    private readonly classService: ClassService,
    private readonly classTopicService: ClassTopicService,
    private readonly assignmentService: AssignmentService,
    private readonly organizationService: OrganizationService,
    private readonly userService: UserService,
    private readonly coursesService: CoursesService,
    private readonly programsService: ProgramsService,
    private readonly householdService: HouseholdService,
  ) {}

  async administratorDashboard(
    organization?: OrganizationDto,
  ): Promise<AdministratorDashboardDto> {
    let organizations = 0;

    if (!organization) {
      organizations = await this.getNumberOfOrganizations();
    }

    const classes = await this.getNumberOfClasses(organization);
    const lessons = await this.getNumberOfLessons(organization);
    const assignments = await this.getNumberOfAssignments(organization);
    const students = await this.getNumberOfStudents(organization);
    const coaches = await this.getNumberOfCoaches(organization);
    const courses = await this.getNumberOfCourses(organization);
    const programs = await this.getNumberOfPrograms(organization);
    const households = await this.getNumberOfHouseholds(organization);

    return plainToInstance(
      AdministratorDashboardDto,
      {
        counts: {
          organizations,
          classes,
          lessons,
          assignments,
          students,
          coaches,
          courses,
          programs,
          households,
        },
      },
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async getNumberOfOrganizations(): Promise<number> {
    const key = this.cacheKey('organizations-count');

    const cachedData = await this.cacheManager.get<number>(key);

    if (cachedData) {
      return cachedData;
    }

    const count = await this.organizationService.getOrganizationsCount();
    await this.cacheManager.set(key, count, this.cacheDuration);

    return count;
  }

  async getNumberOfClasses(organization?: OrganizationDto): Promise<number> {
    const key = this.cacheKey('classes-count', organization);

    const cachedData = await this.cacheManager.get<number>(key);

    if (cachedData) {
      return cachedData;
    }

    const count = await this.classService.getClassesCount(organization);
    await this.cacheManager.set(key, count, this.cacheDuration);

    return count;
  }

  async getNumberOfLessons(organization?: OrganizationDto): Promise<number> {
    const key = this.cacheKey('lessons-count', organization);

    const cachedData = await this.cacheManager.get<number>(key);

    if (cachedData) {
      return cachedData;
    }

    const count = await this.classTopicService.getLessonsCount(organization);
    await this.cacheManager.set(key, count, this.cacheDuration);

    return count;
  }

  async getNumberOfAssignments(
    organization?: OrganizationDto,
  ): Promise<number> {
    const key = this.cacheKey('assignments-count', organization);

    const cachedData = await this.cacheManager.get<number>(key);

    if (cachedData) {
      return cachedData;
    }

    const count =
      await this.assignmentService.getAssignmentsCount(organization);
    await this.cacheManager.set(key, count, this.cacheDuration);

    return count;
  }

  async getNumberOfStudents(organization?: OrganizationDto): Promise<number> {
    const key = this.cacheKey('students-count', organization);

    const cachedData = await this.cacheManager.get<number>(key);

    if (cachedData) {
      return cachedData;
    }

    const count = await this.userService.getStudentsCount(organization);
    await this.cacheManager.set(key, count, this.cacheDuration);

    return count;
  }

  async getNumberOfCoaches(organization?: OrganizationDto): Promise<number> {
    const key = this.cacheKey('coaches-count', organization);

    const cachedData = await this.cacheManager.get<number>(key);

    if (cachedData) {
      return cachedData;
    }

    const count = await this.userService.getCoachesCount(organization);
    await this.cacheManager.set(key, count, this.cacheDuration);

    return count;
  }

  async getNumberOfCourses(organization?: OrganizationDto): Promise<number> {
    const key = this.cacheKey('courses-count', organization);

    const cachedData = await this.cacheManager.get<number>(key);

    if (cachedData) {
      return cachedData;
    }

    const count = await this.coursesService.getCoursesCount(organization);
    await this.cacheManager.set(key, count, this.cacheDuration);

    return count;
  }

  async getNumberOfPrograms(organization?: OrganizationDto): Promise<number> {
    const key = this.cacheKey('programs-count', organization);

    const cachedData = await this.cacheManager.get<number>(key);

    if (cachedData) {
      return cachedData;
    }

    const count = await this.programsService.getProgramsCount(organization);
    await this.cacheManager.set(key, count, this.cacheDuration);

    return count;
  }

  async getNumberOfHouseholds(organization?: OrganizationDto): Promise<number> {
    const key = this.cacheKey('households-count', organization);

    const cachedData = await this.cacheManager.get<number>(key);

    if (cachedData) {
      return cachedData;
    }

    const count = await this.householdService.getHouseholdsCount(organization);
    await this.cacheManager.set(key, count, this.cacheDuration);

    return count;
  }

  private cacheKey(key: string, organization?: OrganizationDto): string {
    const organizationSuffix = organization ? `:org:${organization.id}` : '';
    return `dashboard:letterly-administrator:${key}${organizationSuffix}`;
  }
}
