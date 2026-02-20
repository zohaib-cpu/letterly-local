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
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserType } from '../../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { RolesGuard } from '../../../auth/guards/roles.guard';
import { UserReq } from '../../../auth/types/user-req.type';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';
import { USER_TYPE } from '../../constants/user-type.constant';
import { User, UseUser } from '../../decorators/user.decorator';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { AdminStudentDto } from '../../dto/student/student.dto';
import { StudentService } from '../../services/user/student/student.service';
import { StudentFetchDto } from '../../dto/student/student-fetch.dto';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { AssignCoachDto } from '../../dto/student/assignt-coach.dto';
import { StatusDto } from '../../../common/dto/status.dto';
import { CreateStudentDto } from '../../dto/student/create-student.dto';
import { UserDto } from '../../dto/user.dto';
import { UpdateStudentDto } from '../../dto/student/update-student.dto';
import { AssignStudentClassCoachDto } from '../../dto/student/assign-student-class-coach.dto';
import { UserClassCoachService } from '../../services/user-class-coach/user-class-coach.service';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Admin student')
@Controller('users/student')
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
export class AdminStudentController {
  constructor(
    private readonly studentService: StudentService,
    private readonly userClassCoachService: UserClassCoachService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get list of students' })
  @ApiPaginatedResponse(AdminStudentDto)
  async findStudents(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: StudentFetchDto,
  ): Promise<PageDto<AdminStudentDto>> {
    return await this.studentService.findAll(organization, pageOptionsDto);
  }

  @Get(':id/siblings')
  @ApiOperation({ summary: 'Get list of student siblings' })
  @ApiPaginatedResponse(AdminStudentDto)
  async findSiblings(
    @Param('id') id: string,
    @Organization() organization: OrganizationDto,
  ): Promise<AdminStudentDto[]> {
    return this.studentService.findSiblings(id, organization);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a student' })
  @ApiResponse({
    status: 200,
    description: 'Student',
    type: UserDto,
  })
  async findOne(
    @Param('id') id: string,
    @Organization() organization: OrganizationDto,
  ) {
    return this.studentService.findOne(id, organization);
  }

  @Post()
  @ApiOperation({ summary: 'Create a student' })
  @ApiResponse({
    status: 201,
    description: 'Student created',
    type: AdminStudentDto,
  })
  async createStudent(
    @Organization() organization: OrganizationDto,
    @Body() createStudentDto: CreateStudentDto,
  ) {
    return await this.studentService.create(organization, createStudentDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a student' })
  @ApiResponse({
    status: 200,
    description: 'Student updated',
    type: AdminStudentDto,
  })
  async updateStudent(
    @Organization() organization: OrganizationDto,
    @Param('id') id: number,
    @Body() updateStudentDto: UpdateStudentDto,
  ) {
    return await this.studentService.update(organization, id, updateStudentDto);
  }

  @Post('assign-coach')
  @ApiOperation({ summary: 'Assign a coach to a student' })
  @ApiResponse({
    status: 200,
    description: 'Status of the operation',
    type: StatusDto,
  })
  async assignCoach(@Body() assignCoachDto: AssignCoachDto) {
    return await this.studentService.assignCoach(
      assignCoachDto.studentId,
      assignCoachDto.coachId,
    );
  }

  @Post('assign-class-coach')
  @ApiOperation({ summary: 'Assign a student class coach' })
  @ApiResponse({
    status: 200,
    description: 'Status of the operation',
    type: StatusDto,
  })
  async assignStudentClassCoach(
    @Organization() organization: OrganizationDto,
    @Body() assignStudentClassCoachDto: AssignStudentClassCoachDto,
  ) {
    return await this.userClassCoachService.assignStudentClassCoach(
      organization,
      assignStudentClassCoachDto.studentId,
      assignStudentClassCoachDto.classId,
      assignStudentClassCoachDto.coachId,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a student' })
  @ApiResponse({
    status: 204,
    description: 'The student has been successfully deleted.',
  })
  async deleteStudent(@Param('id') id: number): Promise<void> {
    return await this.studentService.remove(id);
  }
}
