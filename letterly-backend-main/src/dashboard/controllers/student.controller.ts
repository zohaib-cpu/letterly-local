import {
  ClassSerializerInterceptor,
  Controller,
  Get,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { StudentService } from '../services/student.service';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { User, UseUser } from '../../user/decorators/user.decorator';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { UserReq } from '../../auth/types/user-req.type';
import { StudentDashboardDto } from '../dto/student-dashboard.dto';
import { CalendarDto } from '../dto/calendar.dto';
import { getStaticUserId } from '../../helpers/user';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Dashboard')
@UseOrganization()
@UseUser()
@Controller('dashboard')
@UseGuards(JwtGuard)
@ApiBearerAuth()
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Get('student')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.STUDENT, USER_TYPE.PARENT, USER_TYPE.GUARDIAN])
  @ApiOperation({ summary: 'Get dashboard data for student' })
  @ApiResponse({
    status: 200,
    description: 'The dashboard data has been successfully retrieved.',
    type: StudentDashboardDto,
  })
  async getStudentDashboard(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
  ): Promise<StudentDashboardDto> {
    return await this.studentService.studentDashboard(organization, user);
  }

  @Get('student/calendar')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.STUDENT, USER_TYPE.PARENT, USER_TYPE.GUARDIAN])
  @ApiOperation({ summary: 'Get calendar data for student' })
  @ApiResponse({
    status: 200,
    description: 'The calendar data has been successfully retrieved.',
    type: CalendarDto,
  })
  async getStudentCalendar(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Query('dueDateFrom') dueDateFrom: string,
    @Query('dueDateTo') dueDateTo: string,
  ): Promise<CalendarDto[]> {
    return await this.studentService.getCalendar(
      organization,
      getStaticUserId(user),
      dueDateFrom,
      dueDateTo,
    );
  }
}
