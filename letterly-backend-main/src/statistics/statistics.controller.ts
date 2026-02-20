import {
  ClassSerializerInterceptor,
  Controller,
  Get,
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
import { UserType } from 'src/auth/decorators/user-type.decorator';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { UserReq } from 'src/auth/types/user-req.type';
import { GroupedStatisticRubricDto } from 'src/statistics/dto/statistic-rubric.dto';
import { StatisticDto } from 'src/statistics/dto/statistics.dto';
import { TimedCoachStatisticSearchDto } from 'src/statistics/dto/timed-coach-statistic-search.dto';
import { MatrixService } from 'src/statistics/services/matrix/matrix.service';
import { StatisticRubricService } from 'src/statistics/services/statistic-rubric/statistic-rubric.service';
import { USER_TYPE } from 'src/user/constants/user-type.constant';
import { JwtGuard } from '../auth/guards/jwt.guard';
import {
  Organization,
  UseOrganization,
} from '../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../organizations/dto/organization/organization.dto';
import { User, UseUser } from '../user/decorators/user.decorator';
import { AggregatedMatrixDto } from './dto/matrix.dto';
import { TimedStudentStatisticSearchDto } from './dto/timed-student-statistic-search.dto';
import { StatisticsService } from './statistics.service';
import { getStaticUserId } from '../helpers/user';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Global Endpoints')
@Controller('statistics')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class StatisticsController {
  constructor(
    private readonly statisticsService: StatisticsService,
    private readonly statisticRubricsService: StatisticRubricService,
    private readonly matrixService: MatrixService,
  ) {}

  @Get('student/matrix')
  @ApiOperation({ summary: 'Get matrix for student' })
  @ApiResponse({
    status: 200,
    description: 'The found records',
    type: AggregatedMatrixDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.STUDENT,
    USER_TYPE.PARENT,
    USER_TYPE.GUARDIAN,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async getMatrixForStudent(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Query() query: TimedStudentStatisticSearchDto,
  ): Promise<AggregatedMatrixDto> {
    return this.matrixService.getAggregatedMatrix(
      organization,
      [getStaticUserId(user)],
      await this.statisticsService.filterStudentClassIds(
        organization,
        query.classIds,
      ),
      query,
    );
  }

  @Get('student/insights')
  @ApiOperation({ summary: 'Get statistics insights for student' })
  @ApiResponse({
    status: 200,
    description: 'The found records',
    type: StatisticDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.STUDENT,
    USER_TYPE.PARENT,
    USER_TYPE.GUARDIAN,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async getInsightsForStudent(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Query() query: TimedStudentStatisticSearchDto,
  ): Promise<StatisticDto> {
    return this.statisticsService.getAggregatedStatistics(
      organization,
      [getStaticUserId(user)],
      await this.statisticsService.filterStudentClassIds(
        organization,
        query.classIds,
      ),
      query,
    );
  }

  @Get('student/rubrics')
  @ApiOperation({ summary: 'Get rubrics for student' })
  @ApiResponse({
    status: 200,
    description: 'The found records',
    type: GroupedStatisticRubricDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.STUDENT,
    USER_TYPE.PARENT,
    USER_TYPE.GUARDIAN,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async getRubricsForStudent(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Query() query: TimedStudentStatisticSearchDto,
  ): Promise<GroupedStatisticRubricDto[]> {
    return this.statisticRubricsService.getAggregatedRubrics(
      organization,
      [getStaticUserId(user)],
      await this.statisticsService.filterStudentClassIds(
        organization,
        query.classIds,
      ),
      query,
    );
  }

  @Get('coach/matrix')
  @ApiOperation({ summary: "Get matrix for coach's students" })
  @ApiResponse({
    status: 200,
    description: 'The found records',
    type: AggregatedMatrixDto,
  })
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  async getMatrixForCoach(
    @Organization() organization: OrganizationDto,
    @Query() query: TimedCoachStatisticSearchDto,
  ): Promise<AggregatedMatrixDto> {
    return this.matrixService.getAggregatedMatrix(
      organization,
      await this.statisticsService.filterCoachStudentIds(
        organization,
        query.studentIds,
      ),
      await this.statisticsService.filterCoachClassIds(
        organization,
        query.classIds,
      ),
      query,
    );
  }

  @Get('coach/insights')
  @ApiOperation({ summary: "Get statistics insights for coach's students" })
  @ApiResponse({
    status: 200,
    description: 'The found records',
    type: StatisticDto,
  })
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  async getInsightsForCoach(
    @Organization() organization: OrganizationDto,
    @Query() query: TimedCoachStatisticSearchDto,
  ): Promise<StatisticDto> {
    return this.statisticsService.getAggregatedStatistics(
      organization,
      await this.statisticsService.filterCoachStudentIds(
        organization,
        query.studentIds,
      ),
      await this.statisticsService.filterCoachClassIds(
        organization,
        query.classIds,
      ),
      query,
    );
  }

  @Get('coach/rubrics')
  @ApiOperation({ summary: "Get statistics insights for coach's students" })
  @ApiResponse({
    status: 200,
    description: 'The found records',
    type: GroupedStatisticRubricDto,
  })
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  async getRubricsForCoach(
    @Organization() organization: OrganizationDto,
    @Query() query: TimedCoachStatisticSearchDto,
  ): Promise<GroupedStatisticRubricDto[]> {
    return this.statisticRubricsService.getAggregatedRubrics(
      organization,
      await this.statisticsService.filterCoachStudentIds(
        organization,
        query.studentIds,
      ),
      await this.statisticsService.filterCoachClassIds(
        organization,
        query.classIds,
      ),
      query,
    );
  }
}
