import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiConsumes,
  ApiOperation,
  ApiParam,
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
import { ParentService } from '../../services/user/parent/parent.service';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { MyChildrenDto } from '../../dto/my-children.dto';
import { PendingRelationDto } from '../../dto/pending-relation.dto';
import { CreateStudentByParentDto } from '../../dto/student/create-student-by-parent.dto';
import { UserDto } from '../../dto/user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { StatusDto } from '../../../common/dto/status.dto';
import { FetchChildrenDto } from '../../dto/fetch-children.dto';
import { UpdateStudentByParentDto } from '../../dto/student/update-student-by-parent.dto';
import { StudentIdDto } from '../../dto/student-id.dto';
@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Parent')
@Controller('users/parent')
@UseGuards(RolesGuard)
@UserType([USER_TYPE.PARENT, USER_TYPE.GUARDIAN])
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class ParentController {
  constructor(private readonly parentService: ParentService) {}

  @Get()
  @ApiPaginatedResponse(MyChildrenDto)
  @ApiOperation({ summary: 'Get all parents children' })
  async findMyChildren(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: FetchChildrenDto,
  ): Promise<any> {
    return await this.parentService.findMyChildren(
      organization,
      user.id,
      pageOptionsDto,
    );
  }

  @Get('student/:studentId')
  @ApiOperation({ summary: 'Get a student' })
  @ApiResponse({
    status: 200,
    description: 'Get a student',
    type: UserDto,
  })
  @ApiParam({ name: 'studentId', description: 'Student ID' })
  async getStudent(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Param('studentId') studentId: number,
  ): Promise<UserDto> {
    return await this.parentService.getStudent(
      organization,
      user.id,
      studentId,
    );
  }

  @Get('pending-users')
  @ApiOperation({ summary: 'Get list of pending student invitations' })
  @ApiPaginatedResponse(PendingRelationDto)
  async getPendingUsers(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<any> {
    return await this.parentService.getPendingUsers(
      organization,
      user.id,
      pageOptionsDto,
    );
  }

  @Post('student')
  @ApiOperation({ summary: 'Create a student' })
  @UseInterceptors(FileInterceptor('bioPicture'))
  @ApiConsumes('multipart/form-data')
  @ApiResponse({
    status: 200,
    description: 'Create a student',
    type: UserDto,
  })
  async createStudent(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Body() createStudentDto: CreateStudentByParentDto,
    @UploadedFile() bioPicture?: Express.Multer.File,
  ): Promise<UserDto> {
    return await this.parentService.createStudent(
      organization,
      user.id,
      createStudentDto,
      bioPicture,
    );
  }

  @Patch('student/:studentId')
  @ApiOperation({ summary: 'Update a student' })
  @ApiResponse({
    status: 200,
    description: 'Update a student',
    type: UserDto,
  })
  @ApiParam({ name: 'studentId', description: 'Student ID' })
  async updateStudent(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Param('studentId', ParseIntPipe) studentId: number,
    @Body() updateStudentDto: UpdateStudentByParentDto,
  ): Promise<UserDto> {
    return await this.parentService.updateStudent(
      organization,
      user.id,
      studentId,
      updateStudentDto,
    );
  }

  @Post('resend-invitation')
  @ApiOperation({ summary: 'Resend invitation to a student' })
  @ApiResponse({
    status: 200,
    description: 'Resend invitation to a student',
    type: StatusDto,
  })
  async resendInvitation(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Body() resendInvitationDto: StudentIdDto,
  ): Promise<StatusDto> {
    return await this.parentService.resendInvitation(
      organization,
      user.id,
      resendInvitationDto.studentId,
    );
  }
}
