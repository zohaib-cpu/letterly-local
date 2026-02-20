import { EnrollmentService } from '../services/enrollment.service';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { EnrollToCourseDto } from '../dto/enroll-to-course.dto';
import {
  UseInterceptors,
  ClassSerializerInterceptor,
  Controller,
  UseGuards,
  Post,
  Body,
  Get,
  Query,
  Param,
  Patch,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UseUser } from '../../user/decorators/user.decorator';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { EnrollToClassDto } from '../dto/enroll-to-class.dto';
import { EnrollToClassTopicDto } from '../dto/enroll-to-class-topic.dto';
import { EnrollToAssignmentDto } from '../dto/enroll-to-assignment.dto';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { PageDto } from '../../common/dto/page.dto';
import { EnrollmentDto } from '../dto/enrollment.dto';
import { EnrollmentSearchDto } from '../dto/enrollment-search.dto';
import * as Sentry from '@sentry/nestjs';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Admin enrollment')
@Controller('users/enrollment')
@UseGuards(RolesGuard)
@UserType([
  USER_TYPE.ADMINISTRATOR,
  USER_TYPE.SUPER_ADMINISTRATOR,
  USER_TYPE.LETTERLY_ADMINISTRATOR,
])
@UseOrganization()
@ApiBearerAuth()
@UseUser()
@UseGuards(JwtGuard)
export class AdminEnrollmentController {
  constructor(private readonly enrollmentService: EnrollmentService) {}

  @Get('student/:id')
  @ApiOperation({ summary: 'Get all enrollments for student' })
  @ApiPaginatedResponse(EnrollmentDto)
  async findAllForStudent(
    @Organization() organization: OrganizationDto,
    @Param('id') studentId: string,
    @Query() pageOptionsDto: EnrollmentSearchDto,
  ): Promise<PageDto<EnrollmentDto>> {
    return this.enrollmentService.findAllForStudent(
      organization,
      studentId,
      pageOptionsDto,
    );
  }

  @Post('course')
  @ApiOperation({ summary: 'Enroll a student to a course' })
  async enrollStudentToCourse(
    @Organization() organization: OrganizationDto,
    @Body() enrollStudentDto: EnrollToCourseDto,
  ) {
    Sentry.captureMessage('[enroll] Start course enrollment', {
      extra: {
        studentId: enrollStudentDto.studentId,
        courseId: enrollStudentDto.courseId,
        classIds: enrollStudentDto?.classIds,
      },
    });

    return await this.enrollmentService.enrollStudentToCourse(
      enrollStudentDto,
      organization,
      true,
    );
  }

  @Post('class')
  @ApiOperation({ summary: 'Enroll a student to a class' })
  async enrollStudentToClass(
    @Organization() organization: OrganizationDto,
    @Body() enrollStudentDto: EnrollToClassDto,
  ) {
    Sentry.captureMessage('[enroll] Start class enrollment', {
      extra: {
        studentId: enrollStudentDto.studentId,
        classId: enrollStudentDto.classId,
      },
    });

    return await this.enrollmentService.enrollStudentToSingleClass(
      enrollStudentDto,
      organization,
    );
  }

  @Post('lesson')
  @ApiOperation({ summary: 'Enroll a student to a lesson' })
  async enrollStudentToLesson(
    @Organization() organization: OrganizationDto,
    @Body() enrollStudentDto: EnrollToClassTopicDto,
  ) {
    Sentry.captureMessage('[enroll] Start lesson enrollment', {
      extra: {
        studentId: enrollStudentDto.studentId,
        classTopicId: enrollStudentDto.classTopicId,
      },
    });

    return await this.enrollmentService.enrollStudentToSingleClassTopic(
      enrollStudentDto,
      organization,
    );
  }

  @Post('assignment')
  @ApiOperation({ summary: 'Enroll a student to an assignment' })
  async enrollStudentToAssignment(
    @Organization() organization: OrganizationDto,
    @Body() enrollStudentDto: EnrollToAssignmentDto,
  ) {
    Sentry.captureMessage('[enroll] Start assignment enrollment', {
      extra: {
        studentId: enrollStudentDto.studentId,
        assignmentId: enrollStudentDto.assignmentId,
      },
    });

    return await this.enrollmentService.enrollStudentToSingleAssignment(
      enrollStudentDto,
      organization,
    );
  }

  @Patch('class/suspend')
  @ApiOperation({ summary: 'Suspend a student from a class' })
  async removeStudentFromClass(
    @Organization() organization: OrganizationDto,
    @Body() enrollStudentDto: EnrollToClassDto,
  ) {
    Sentry.captureMessage('[enroll] Start class suspension', {
      extra: {
        studentId: enrollStudentDto.studentId,
        classId: enrollStudentDto.classId,
      },
    });

    return await this.enrollmentService.suspendStudentFromClass(
      enrollStudentDto,
      organization,
    );
  }

  @Patch('course/suspend')
  @ApiOperation({ summary: 'Suspend a student from a course' })
  async removeStudentFromCourse(
    @Organization() organization: OrganizationDto,
    @Body() enrollStudentDto: EnrollToCourseDto,
  ) {
    Sentry.captureMessage('[enroll] Start course suspension', {
      extra: {
        studentId: enrollStudentDto.studentId,
        courseId: enrollStudentDto.courseId,
      },
    });

    return await this.enrollmentService.suspendStudentFromCourse(
      enrollStudentDto,
      organization,
    );
  }
}
