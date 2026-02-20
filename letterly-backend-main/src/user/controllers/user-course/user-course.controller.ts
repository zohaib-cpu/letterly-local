import {
  BadRequestException,
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
  Req,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { JwtGuard } from 'src/auth/guards/jwt.guard';
import { UserReq } from 'src/auth/types/user-req.type';
import { ApiPaginatedResponse } from 'src/common/decorators/api-paginated-response.decorator';
import { PageDto } from 'src/common/dto/page.dto';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { User, UseUser } from 'src/user/decorators/user.decorator';
import { GetUserCoursesDto } from 'src/user/dto/get-user-courses.dto';
import { UserCourseDto } from 'src/user/dto/user-course.dto';
import { UserCourseService } from 'src/user/services/user-course/user-course.service';
import { CourseDto } from '../../../programs/dto/course/course.dto';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';
import { PageFetchWithSearchDto } from 'src/common/dto/page-fetch-with-search.dto';
import { CreateUserCourseDtoV2 } from '../../dto/create-user-course-v2.dto';
@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('User Courses')
@Controller('user-courses')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class UserCourseController {
  constructor(private readonly userCourseService: UserCourseService) {}

  @Get()
  @ApiOperation({ summary: 'List user courses' })
  @ApiPaginatedResponse(UserCourseDto)
  async listUserCourses(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Query() pageOptionsDto: GetUserCoursesDto,
  ): Promise<PageDto<UserCourseDto>> {
    return this.userCourseService.findAll(organization, user, pageOptionsDto);
  }

  @Get(':studentId/available')
  @ApiOperation({
    summary: 'List courses available for enrollment for a specific student',
  })
  @ApiPaginatedResponse(CourseDto)
  async listAvailableCourses(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Param('studentId') studentId: number,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<CourseDto>> {
    return this.userCourseService.findAvailableCourses(
      organization,
      studentId,
      pageOptionsDto,
    );
  }

  @Post()
  @ApiOperation({ summary: 'Create user course by course ID' })
  @ApiResponse({
    status: 201,
    description: 'The user course has been successfully created.',
    type: UserCourseDto,
  })
  async createUserCourse(): Promise<UserCourseDto> {
    throw new BadRequestException('Not implemented');
  }

  @Post('v2')
  @ApiOperation({ summary: 'Create user course by course ID' })
  @ApiResponse({
    status: 201,
    description: 'The user course has been successfully created.',
    type: UserCourseDto,
  })
  async createUserCourseV2(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Body() createUserCourseDto: CreateUserCourseDtoV2,
  ): Promise<PageDto<UserCourseDto>> {
    return await this.userCourseService.createByCourseIdV2(
      organization,
      user,
      createUserCourseDto,
    );
  }

  @Delete('cleanup')
  @ApiOperation({ summary: 'Cleanup user courses' })
  @ApiResponse({
    status: 204,
    description: 'The user courses have been successfully cleaned up.',
  })
  async cleanupUserCourses(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
  ): Promise<void> {
    return await this.userCourseService.cleanupUserCourse(organization, user);
  }

  @Delete(':courseId')
  @ApiOperation({ summary: 'Delete user course by course ID' })
  @ApiResponse({
    status: 204,
    description: 'The user course has been successfully deleted.',
  })
  async removeUserCourse(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Param('courseId') courseId: number,
  ): Promise<void> {
    return this.userCourseService.deleteByCourseId(
      organization,
      user,
      courseId,
    );
  }
}
