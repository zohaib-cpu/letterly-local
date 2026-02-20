import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { DynamicFiltersService } from '../services/dynamic-filters.service';
import { UseUser } from '../../user/decorators/user.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { CoachAndAdmins } from '../../auth/decorators/shared-user-type.decorator';
import { EnumDto } from '../dto/enum.dto';
import { PageFetchWithSearchDto } from '../dto/page-fetch-with-search.dto';
import { FilterLessonsDto } from '../dto/dynamic-filters/filter-lessons.dto';
import { FilterAssignmentsDto } from '../dto/dynamic-filters/filter-assignments.dto';
import { PageDto } from '../../common/dto/page.dto';
import { ApiPaginatedResponse } from '../decorators/api-paginated-response.decorator';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { ClassTopicSearchDto } from '../../classes/dto/class-topic/class-topic-search.dto';
import { AssignmentSearchDto } from '../../assignments/dto/assignment/assignment-search.dto';
import { FilterClassesDto } from '../dto/dynamic-filters/filter-classes.dto';
import { FilterCoursesDto } from '../dto/dynamic-filters/filter-courses.dto';
import { FilterCoachesDto } from '../dto/dynamic-filters/filter-coaches.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Dynamic Filters (enums)', 'Common')
@Controller('dynamic/filters')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class DynamicFiltersController {
  constructor(private readonly dynamicFiltersService: DynamicFiltersService) {}

  @Get('admin/classes')
  @ApiOperation({ summary: 'Get all classes enums' })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiPaginatedResponse(EnumDto)
  async findAllForAdminClasses(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: FilterClassesDto,
  ): Promise<PageDto<EnumDto>> {
    return this.dynamicFiltersService.findAllClasses(
      organization,
      pageOptionsDto,
    );
  }

  @Get('admin/courses')
  @ApiOperation({ summary: 'Get all courses enums' })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiPaginatedResponse(EnumDto)
  async findAllForAdminCourses(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: FilterCoursesDto,
  ): Promise<PageDto<EnumDto>> {
    return this.dynamicFiltersService.findAllCourses(
      organization,
      pageOptionsDto,
    );
  }

  @Get('admin/lessons')
  @ApiOperation({ summary: 'Get all lessons enums' })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiPaginatedResponse(EnumDto)
  async findAllForAdminLessons(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: FilterLessonsDto,
  ): Promise<PageDto<EnumDto>> {
    return this.dynamicFiltersService.findAllLessons(
      organization,
      pageOptionsDto,
    );
  }

  @Get('admin/assignments')
  @ApiOperation({ summary: 'Get all assignments enums' })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiPaginatedResponse(EnumDto)
  async findAllForAdminAssignments(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: FilterAssignmentsDto,
  ): Promise<PageDto<EnumDto>> {
    return this.dynamicFiltersService.findAllAssignments(
      organization,
      pageOptionsDto,
    );
  }

  @Get('admin/coaches')
  @ApiOperation({ summary: 'Get all coaches enums' })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiPaginatedResponse(EnumDto)
  async findAllForAdminCoaches(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: FilterCoachesDto,
  ): Promise<PageDto<EnumDto>> {
    return this.dynamicFiltersService.findAllCoaches(
      organization,
      pageOptionsDto,
    );
  }

  @Get('admin/students')
  @ApiOperation({ summary: 'Get all students enums' })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiPaginatedResponse(EnumDto)
  async findAllForAdminStudents(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<EnumDto>> {
    return await this.dynamicFiltersService.findAllStudents(
      organization,
      pageOptionsDto,
    );
  }

  @Get('admin/knowledge-point-classifications')
  @ApiOperation({
    summary: 'Get all knowledge point classifications enums',
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiPaginatedResponse(EnumDto)
  async findAllForAdminKnowledgePointClassifications(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<EnumDto>> {
    return this.dynamicFiltersService.findAllKnowledgePointClassifications(
      organization,
      pageOptionsDto,
    );
  }

  // Coach section
  // assignment classification
  @Get('coach/assignment-classifications')
  @ApiOperation({ summary: 'Get all assignment classifications enums' })
  @UseGuards(RolesGuard)
  @CoachAndAdmins()
  @ApiPaginatedResponse(EnumDto)
  async findAllForCoachAssignmentClassifications(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<EnumDto>> {
    return await this.dynamicFiltersService.findAllAssignmentClassifications(
      organization,
      pageOptionsDto,
    );
  }

  // Get coach students
  @Get('coach/students')
  @ApiOperation({ summary: 'Get all students enums for coach' })
  @UseGuards(RolesGuard)
  @CoachAndAdmins()
  @ApiPaginatedResponse(EnumDto)
  async findAllForCoachStudents(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<EnumDto>> {
    return await this.dynamicFiltersService.findAllStudentsForCoach(
      organization,
      pageOptionsDto,
    );
  }

  @Get('coach/lessons')
  @ApiOperation({ summary: 'Get all lessons enums for coach' })
  @UseGuards(RolesGuard)
  @CoachAndAdmins()
  @ApiPaginatedResponse(EnumDto)
  async findAllForCoachLessons(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: AssignmentSearchDto,
  ): Promise<PageDto<EnumDto>> {
    return this.dynamicFiltersService.findAllLessonsForCoach(
      organization,
      pageOptionsDto,
    );
  }

  @Get('coach/week-numbers')
  @ApiOperation({ summary: 'Get all week numbers enums for coach' })
  @UseGuards(RolesGuard)
  @CoachAndAdmins()
  @ApiPaginatedResponse(EnumDto)
  async findAllWeekNumbersForCoach(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: AssignmentSearchDto,
  ): Promise<PageDto<EnumDto>> {
    return this.dynamicFiltersService.findAllWeekNumbersForCoach(
      organization,
      pageOptionsDto,
    );
  }

  @Get('student/lessons')
  @ApiOperation({ summary: 'Get all lessons enums for students' })
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.STUDENT])
  @ApiPaginatedResponse(EnumDto)
  async findAllForStudentsLessons(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: ClassTopicSearchDto,
  ): Promise<PageDto<EnumDto>> {
    return this.dynamicFiltersService.findAllLessonsForStudents(
      organization,
      pageOptionsDto,
    );
  }
}
