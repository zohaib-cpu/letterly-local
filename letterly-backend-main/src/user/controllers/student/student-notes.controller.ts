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
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { UserNoteService } from '../../services/user-note/user-note.service';
import { CreateUserNoteDto } from '../../dto/create-user-note.dto';
import { StudentNotesFetchDto } from '../../dto/student/student-notes-fetch.dto';
import { UserNoteDto } from '../../dto/user-note.dto';
import { UpdateUserNoteDto } from '../../dto/update-user-note.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Admin student notes')
@Controller('users/student/notes')
@UseGuards(RolesGuard)
@UserType([
  USER_TYPE.ADMINISTRATOR,
  USER_TYPE.SUPER_ADMINISTRATOR,
  USER_TYPE.LETTERLY_ADMINISTRATOR,
])
@UseOrganization()
@ApiBearerAuth()
@UseGuards(JwtGuard)
@UseUser()
export class AdminStudentNotesController {
  constructor(private readonly userNoteService: UserNoteService) {}

  @Get()
  @ApiOperation({ summary: 'Get list of students notes' })
  @ApiPaginatedResponse(StudentNotesFetchDto)
  async findStudents(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: StudentNotesFetchDto,
  ): Promise<PageDto<UserNoteDto>> {
    return this.userNoteService.findAll(
      pageOptionsDto.studentId,
      pageOptionsDto,
    );
  }

  @Post()
  @ApiOperation({ summary: 'Create a new student note' })
  @ApiResponse({
    status: 201,
    description: 'The student note has been successfully created.',
    type: UserNoteDto,
  })
  async create(
    @Body() createUserNoteDto: CreateUserNoteDto,
    @User() user: UserReq,
  ) {
    return await this.userNoteService.create(user.id, createUserNoteDto);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a student note' })
  @ApiResponse({
    status: 200,
    description: 'The student note has been successfully updated.',
    type: UserNoteDto,
  })
  async update(
    @Param('id') id: number,
    @User() user: UserReq,
    @Body() updateUserNoteDto: UpdateUserNoteDto,
  ) {
    return await this.userNoteService.update(id, user.id, updateUserNoteDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a student note' })
  @ApiResponse({
    status: 204,
    description: 'The student note has been successfully deleted.',
  })
  async delete(@Param('id') id: number, @User() user: UserReq) {
    return await this.userNoteService.delete(id, user.id);
  }
}
