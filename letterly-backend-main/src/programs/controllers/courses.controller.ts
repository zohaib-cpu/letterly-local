import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from 'src/auth/guards/jwt.guard';
import { ApiPaginatedResponse } from 'src/common/decorators/api-paginated-response.decorator';
import { PageFetchWithSearchDto } from 'src/common/dto/page-fetch-with-search.dto';
import { PageDto } from 'src/common/dto/page.dto';
import {
  Organization,
  UseOrganization,
} from 'src/organizations/decorators/organization.decorator';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { CourseDto } from 'src/programs/dto/course/course.dto';
import { CoursesService } from 'src/programs/services/courses.service';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { CreateCourseDto } from '../dto/course/create-course.dto';
import { UpdateCourseDto } from '../dto/course/update-course.dto';
import { CourseSearchDto } from '../dto/course/course-search.dto';
import { FileFieldsInterceptor } from '@nestjs/platform-express';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Courses')
@Controller('courses')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all courses' })
  @ApiPaginatedResponse(CourseDto)
  async findAll(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
    @Query('programId') programId?: number[],
  ): Promise<PageDto<CourseDto>> {
    return this.coursesService.findAll(
      organization,
      pageOptionsDto,
      true,
      programId,
    );
  }

  // Admin area
  @Get('admin')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Get all courses for admin' })
  @ApiPaginatedResponse(CourseDto)
  async findAllForAdmin(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: CourseSearchDto,
  ): Promise<PageDto<CourseDto>> {
    return await this.coursesService.findAllForAdmin(
      organization,
      pageOptionsDto,
    );
  }

  @Get('admin/:id')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Get a course for admin' })
  async findOneForAdmin(
    @Organization() organization: OrganizationDto,
    @Param('id') id: number,
  ): Promise<CourseDto> {
    return await this.coursesService.findOne(organization, id, undefined);
  }

  @Post('admin')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'largePicture', maxCount: 1 }]),
  )
  @ApiOperation({ summary: 'Create a course for admin' })
  async createForAdmin(
    @Organization() organization: OrganizationDto,
    @Body() courseDto: CreateCourseDto,
    @UploadedFiles()
    files?: {
      largePicture?: Express.Multer.File[];
    },
  ): Promise<CourseDto> {
    return await this.coursesService.create(organization, courseDto, files);
  }

  @Patch('admin/:id')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'largePicture', maxCount: 1 }]),
  )
  @ApiOperation({ summary: 'Update a course for admin' })
  async updateForAdmin(
    @Organization() organization: OrganizationDto,
    @Param('id') id: number,
    @Body() courseDto: UpdateCourseDto,
    @UploadedFiles()
    files?: {
      largePicture?: Express.Multer.File[];
    },
  ): Promise<CourseDto> {
    return this.coursesService.update(organization, id, courseDto, files);
  }

  @Delete('admin/:id')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Delete a course for admin' })
  async deleteForAdmin(
    @Organization() organization: OrganizationDto,
    @Param('id') id: number,
  ): Promise<void> {
    return this.coursesService.delete(organization, id);
  }
}
