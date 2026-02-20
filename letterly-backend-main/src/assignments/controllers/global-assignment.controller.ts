import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { PageFetchWithSearchNoDefaultsDto } from '../../common/dto/page-fetch-with-search-no-defaults.dto';
import { PageDto } from '../../common/dto/page.dto';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UseUser, User } from '../../user/decorators/user.decorator';
import { UserDto } from '../../user/dto/user.dto';
import { AdminAssignmentOverviewDto } from '../dto/assignment/admin-assignment-overview.dto';
import { AssignmentAdminSearchDto } from '../dto/assignment/assignment-admin-search.dto';
import { AssignmentDetailsDto } from '../dto/assignment/assignment-details.dto';
import { AssignmentInMenuDto } from '../dto/assignment/assignment-in-menu.dto';
import { AssignmentSearchDto } from '../dto/assignment/assignment-search.dto';
import { AssignmentDto } from '../dto/assignment/assignment.dto';
import { AssignmentsByDateDto } from '../dto/assignment/assignments-by-date.dto';
import { RichContentResultDto } from '../dto/assignment/rich-content-result.dto';
import { RichContentSearchDto } from '../dto/assignment/rich-content-search.dto';
import { KnowledgePointGroupedDto } from '../dto/knowledge-point/knowledge-point-grouped.dto';
import { AssignmentService } from '../services/assignment/assignment.service';
import { KnowledgePointService } from '../services/knowledge-point/knowledge-point.service';
@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Global Endpoints')
@Controller('assignments')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class GlobalAssignmentController {
  constructor(
    private readonly assignmentService: AssignmentService,
    private readonly knowledgePointService: KnowledgePointService,
  ) {}

  @Get('knowledge-points')
  @ApiOperation({
    summary:
      'Get all knowledge points of organization grouped by knowledge point classification',
  })
  @ApiResponse({
    status: 200,
    description: 'All knowledge points grouped by classification',
    type: [KnowledgePointGroupedDto],
  })
  @ApiPaginatedResponse(KnowledgePointGroupedDto)
  async getKnowledgePoints(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto?: PageFetchWithSearchNoDefaultsDto,
  ): Promise<KnowledgePointGroupedDto[] | PageDto<KnowledgePointGroupedDto>> {
    return this.knowledgePointService.getAllOrganizationKnowledgePoints(
      organization,
      pageOptionsDto,
    );
  }

  @Get('student')
  @ApiOperation({ summary: 'Get all assignments for student' })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.LETTERLY_ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.STUDENT,
    USER_TYPE.PARENT,
    USER_TYPE.GUARDIAN,
  ])
  @ApiPaginatedResponse(AssignmentDto)
  async findAllForStudent(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: AssignmentSearchDto,
  ): Promise<PageDto<AssignmentDto>> {
    return this.assignmentService.findAllForStudentV2(
      organization,
      pageOptionsDto,
      false,
    );
  }

  // Get assignments for student menu
  @Get('student/menu')
  @ApiOperation({ summary: 'Get assignments for student menu' })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.LETTERLY_ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.STUDENT,
    USER_TYPE.PARENT,
    USER_TYPE.GUARDIAN,
  ])
  @ApiResponse({
    status: 200,
    description: 'All assignments for student menu',
    type: [AssignmentInMenuDto],
  })
  async findAllForStudentMenu(
    @Organization() organization: OrganizationDto,
  ): Promise<AssignmentInMenuDto[]> {
    return this.assignmentService.findAllForStudentMenu(organization);
  }

  // Get assignment details by id
  @Get('student/details/:id')
  @ApiOperation({ summary: 'Get assignment details by id' })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.LETTERLY_ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.STUDENT,
    USER_TYPE.PARENT,
    USER_TYPE.GUARDIAN,
  ])
  @ApiResponse({
    status: 200,
    description: 'Assignment details',
    type: AssignmentDetailsDto,
  })
  async findByIdForStudent(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: string,
  ): Promise<AssignmentDetailsDto> {
    // Check if user can access this assignment (enforces isFree check for unsubscribed users)
    await this.assignmentService.canUserAccessAssignment(
      organization,
      user.id,
      +id,
    );

    return this.assignmentService.findDetailsForStudent(organization, +id);
  }

  @Get('coach')
  @ApiOperation({ summary: 'Get all assignments for coach' })
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  @ApiPaginatedResponse(AssignmentDto)
  async findAllForCoach(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: AssignmentSearchDto,
  ): Promise<PageDto<AssignmentDto>> {
    return this.assignmentService.findAllForCoach(
      organization,
      pageOptionsDto,
      false,
    );
  }

  @Get('admin')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Get all assignments for admin' })
  @ApiPaginatedResponse(AssignmentDto)
  async findAllForAdmin(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: AssignmentAdminSearchDto,
  ): Promise<PageDto<AssignmentDto>> {
    // Parse includes with backward compatibility defaults
    const includeTokens = (pageOptionsDto.include ?? '')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);

    // Context-aware defaults based on UI analysis
    // Main admin list doesn't need status - only student/coach views do
    const includes = new Set(
      includeTokens.length > 0 ? includeTokens : [], // Default to minimal - let UI opt-in to what it needs
    );
    const result = await this.assignmentService.findAll(
      organization,
      pageOptionsDto,
      false,
      undefined,
      undefined,
      { includes },
    );
    return result;
  }

  // Get assignment details by id for admin users
  @Get(':id')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
    USER_TYPE.MASTER_COACH,
    USER_TYPE.TEACHER,
  ])
  @ApiOperation({ summary: 'Get assignment details by id for admin users' })
  @ApiResponse({
    status: 200,
    description: 'Assignment details',
    type: AssignmentDto,
  })
  async findByIdForAdmin(
    @Organization() organization: OrganizationDto,
    @Param('id', ParseIntPipe) id: number,
    @Query('studentId') studentId?: string,
  ): Promise<AssignmentDto> {
    return this.assignmentService.findOne(
      organization,
      id,
      studentId ? parseInt(studentId, 10) : undefined,
    );
  }

  // Get assignment overview for admin users
  @Get('admin/:id/overview')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Get assignment overview for admin users' })
  @ApiResponse({
    status: 200,
    description: 'Assignment overview with status, dates, and activity',
    type: AdminAssignmentOverviewDto,
  })
  async getAssignmentOverviewForAdmin(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id', ParseIntPipe) assignmentId: number,
    @Query('studentId') studentId?: string,
  ): Promise<AdminAssignmentOverviewDto> {
    return this.assignmentService.getAdminAssignmentOverview(
      organization,
      assignmentId,
      studentId,
    );
  }

  @Get('admin/coach-view')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({
    summary: 'Get all assignments for admin in coach-like view format',
  })
  @ApiPaginatedResponse(AssignmentDto)
  async findAllForAdminCoachView(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: AssignmentSearchDto,
  ): Promise<PageDto<AssignmentDto>> {
    console.log('🔍 [DEBUG] Admin Coach View Endpoint Called!');
    console.log('📋 [DEBUG] Received filters:', {
      assignmentType: pageOptionsDto.assignmentType,
      coach: pageOptionsDto.coach,
      assignmentStatus: pageOptionsDto.assignmentStatus,
      student: pageOptionsDto.student,
      classTopic: pageOptionsDto.classTopic,
      dueDateFrom: pageOptionsDto.dueDateFrom,
      dueDateTo: pageOptionsDto.dueDateTo,
      page: pageOptionsDto.page,
      take: pageOptionsDto.take,
      search: pageOptionsDto.search,
    });

    const result = await this.assignmentService.findAllForAdminCoachView(
      organization,
      pageOptionsDto,
    );

    console.log('📊 [DEBUG] Results summary:', {
      totalResults: result.meta?.itemCount || 0,
      currentPageResults: result.data?.length || 0,
      hasFilters: !!(
        pageOptionsDto.assignmentType ||
        pageOptionsDto.coach ||
        pageOptionsDto.assignmentStatus
      ),
    });

    return result;
  }

  @Get('admin/status')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Get all assignments for admin by status' })
  @ApiPaginatedResponse(AssignmentDto)
  async findAllByStatus(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: AssignmentAdminSearchDto,
  ): Promise<PageDto<AssignmentDto>> {
    return this.assignmentService.findAllByStatus(organization, pageOptionsDto);
  }

  @Get('admin/rich-content')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({
    summary:
      'Find assignments and submissions with rich content for testing admin modal',
    description:
      'Searches for assignments with rich content (highlighting, comments) to help test admin overview modal functionality',
  })
  @ApiResponse({
    status: 200,
    description: 'Rich content assignments and submissions found',
    type: RichContentResultDto,
  })
  async findRichContent(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() searchDto: RichContentSearchDto,
  ): Promise<RichContentResultDto> {
    return this.assignmentService.findRichContentAssignments(
      organization,
      searchDto,
    );
  }

  @Get('student/group-daily')
  @ApiOperation({ summary: 'Get all assignments for student grouped daily' })
  @ApiResponse({
    status: 200,
    description: 'All assignments for student grouped daily',
    type: [AssignmentsByDateDto],
  })
  async findFilteredForStudentGroupDaily(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query('dueDateFrom') dueDateFrom: string,
    @Query('dueDateTo') dueDateTo: string,
  ): Promise<AssignmentsByDateDto[]> {
    return this.assignmentService.findAllForStudentGroupDaily(
      organization,
      dueDateFrom,
      dueDateTo,
      false,
    );
  }

  @Get('coach/group-daily')
  @ApiOperation({ summary: 'Get all assignments for coach grouped daily' })
  @ApiResponse({
    status: 200,
    description: 'All assignments for coach grouped daily',
    type: [AssignmentsByDateDto],
  })
  async findFilteredForCoachGroupDaily(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query('dueDateFrom') dueDateFrom: string,
    @Query('dueDateTo') dueDateTo: string,
  ): Promise<AssignmentsByDateDto[]> {
    return this.assignmentService.findAllForCoachGroupDaily(
      organization,
      dueDateFrom,
      dueDateTo,
      false,
    );
  }
}
