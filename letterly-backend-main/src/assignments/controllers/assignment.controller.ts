import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
  BadRequestException,
} from '@nestjs/common';
import * as Sentry from '@sentry/nestjs';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { User, UseUser } from '../../user/decorators/user.decorator';
import { AssignmentService } from '../services/assignment/assignment.service';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { PageDto } from '../../common/dto/page.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UserDto } from '../../user/dto/user.dto';
import { AssignmentSearchDto } from '../dto/assignment/assignment-search.dto';
import { AssignmentPaginationDto } from '../dto/assignment/assignment-pagination.dto';
import { AssignmentDto } from '../dto/assignment/assignment.dto';
import { Classes, UseClass } from '../../classes/decorators/classes.decorator';
import {
  ClassTopic,
  UseClassTopic,
} from '../../classes/decorators/class-topic.decorator';
import { ClassTopicDto } from '../../classes/dto/class-topic/class-topic.dto';
import { ClassDto } from '../../classes/dto/class/classes.dto';
import { Assignment, UseAssignment } from '../decorators/assignment.decorator';
import { DocumentService } from '../../documents/services/document/document.service';
import { UpdateAssignmentDto } from '../dto/assignment/update-assignment.dto';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';
import {
  FilesInterceptor,
  AnyFilesInterceptor,
} from '@nestjs/platform-express';
import { UserReq } from '../../auth/types/user-req.type';
import { DocumentDto } from '../../documents/dto/document/document.dto';
import { UploadAssetDocumentsDto } from '../../common/dto/upload-asset-documents.dto';
import { AssignmentsByDateDto } from '../dto/assignment/assignments-by-date.dto';
import { AssignmentAdminSearchDto } from '../dto/assignment/assignment-admin-search.dto';
import { CreateAdminAssignmentDto } from '../dto/assignment/create-assignment.dto';
import { UpdateAdminAssignmentDto } from '../dto/assignment/update-admin-assignment.dto';
import { DOCUMENT_LINK_ID_TYPE } from '../../documents/constants/document-link-id-type.constant';
import { StatusDto } from '../../common/dto/status.dto';
import { LinkDocumentDto } from '../../documents/dto/document/link-document.dto';
import { CloneAssignmentDto } from '../dto/assignment/clone-assignment.dto';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Assignments')
@Controller('classes/:classId/class-topics/:classTopicId/assignments')
@UseGuards(JwtGuard)
@UseClassTopic()
@UseClass()
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class AssignmentController {
  constructor(
    private readonly assignmentService: AssignmentService,
    private readonly documentService: DocumentService,
  ) {}

  private validateAndGroupFiles(files: Express.Multer.File[]): {
    groupedFiles: Record<string, Express.Multer.File[]>;
    errors: string[];
  } {
    const errors: string[] = [];
    const allowedFieldPatterns = [
      /^studentFiles$/,
      /^coachFiles$/,
      /^documentTags\.\d+\$/,
      /^documentTags\[\d+\]$/,
    ];

    // Check if all fields are allowed
    files = files.filter((file) => {
      return allowedFieldPatterns.some((pattern) =>
        pattern.test(file.fieldname),
      );
    });

    // Group files by field name
    const groupedFiles = files.reduce(
      (acc, file) => {
        if (!acc[file.fieldname]) {
          acc[file.fieldname] = [];
        }
        acc[file.fieldname].push(file);
        return acc;
      },
      {} as Record<string, Express.Multer.File[]>,
    );

    // Check file limits for each field
    if (groupedFiles['studentFiles']?.length > 10) {
      errors.push('Too many student files. Maximum is 10.');
    }
    if (groupedFiles['coachFiles']?.length > 10) {
      errors.push('Too many coach files. Maximum is 10.');
    }

    return { groupedFiles, errors };
  }

  // Admin area
  @Get('admin')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Get all assignments for admin' })
  @ApiPaginatedResponse(AssignmentDto)
  async findFilteredForAdmin(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Query() pageOptionsDto: AssignmentAdminSearchDto,
  ): Promise<PageDto<AssignmentDto>> {
    return this.assignmentService.findAll(
      organization,
      pageOptionsDto,
      true,
      classInstance,
      classTopic,
    );
  }

  @Post('admin')
  @ApiOperation({ summary: 'Create new assignment' })
  @ApiResponse({
    status: 200,
    description: 'The assignment has been successfully created.',
    type: AssignmentDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(AnyFilesInterceptor())
  async create(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Body() createAssignmentDto: CreateAdminAssignmentDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ): Promise<AssignmentDto> {
    const { groupedFiles, errors } = this.validateAndGroupFiles(files);

    if (errors.length > 0) {
      throw new BadRequestException({
        message: 'File validation failed',
        errors: errors,
      });
    }

    return await this.assignmentService.create(
      organization,
      createAssignmentDto,
      {
        studentFiles: groupedFiles['studentFiles'] || [],
        coachFiles: groupedFiles['coachFiles'] || [],
        ...groupedFiles,
      },
    );
  }

  @Post('admin/clone')
  @ApiOperation({ summary: 'Clone assignment' })
  @ApiResponse({
    status: 200,
    description: 'The assignment has been successfully cloned.',
    type: AssignmentDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async clone(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Body() cloneAssignmentDto: CloneAssignmentDto,
  ): Promise<AssignmentDto> {
    return await this.assignmentService.clone(organization, cloneAssignmentDto);
  }

  @Patch('admin/:id')
  @ApiOperation({ summary: 'Update assignment' })
  @ApiResponse({
    status: 200,
    description: 'The assignment has been successfully updated.',
    type: AssignmentDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(AnyFilesInterceptor())
  async adminUpdate(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAssignmentDto: UpdateAdminAssignmentDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ): Promise<AssignmentDto> {
    const { groupedFiles, errors } = this.validateAndGroupFiles(files || []);

    if (errors.length > 0) {
      throw new BadRequestException({
        message: 'File validation failed',
        errors: errors,
      });
    }

    return await this.assignmentService.adminUpdate(
      organization,
      id,
      updateAssignmentDto,
      {
        studentFiles: groupedFiles['studentFiles'] || [],
        coachFiles: groupedFiles['coachFiles'] || [],
        ...groupedFiles,
      },
    );
  }

  @Delete('admin/:id')
  @ApiOperation({ summary: 'Delete assignment' })
  @ApiResponse({
    status: 204,
    description: 'The assignment has been successfully deleted.',
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async delete(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return await this.assignmentService.remove(id);
  }

  // /Admin area

  @Get('student')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.STUDENT, USER_TYPE.PARENT, USER_TYPE.GUARDIAN])
  @ApiOperation({ summary: 'Get all assignments for student' })
  @ApiPaginatedResponse(AssignmentDto)
  async findFilteredForStudent(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Query() pageOptionsDto: AssignmentSearchDto,
  ): Promise<PageDto<AssignmentDto>> {
    return this.assignmentService.findAllForStudentV2(
      organization,
      pageOptionsDto,
      true,
      classInstance,
      classTopic,
    );
  }

  @Get('student/group-daily')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.STUDENT, USER_TYPE.PARENT, USER_TYPE.GUARDIAN])
  @ApiOperation({ summary: 'Get all assignments for student grouped daily' })
  @ApiResponse({
    status: 200,
    description: 'All assignments for student grouped daily',
    type: [AssignmentsByDateDto],
  })
  async findFilteredForStudentGroupDaily(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Query('dueDateFrom') dueDateFrom: string,
    @Query('dueDateTo') dueDateTo: string,
  ): Promise<AssignmentsByDateDto[]> {
    return this.assignmentService.findAllForStudentGroupDaily(
      organization,
      dueDateFrom,
      dueDateTo,
      true,
      classInstance,
      classTopic,
    );
  }

  @Get('coach')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  @ApiOperation({ summary: 'Get all assignments of each student for coach' })
  @ApiPaginatedResponse(AssignmentDto)
  async findFilteredForCoach(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Query() pageOptionsDto: AssignmentSearchDto,
  ): Promise<PageDto<AssignmentDto>> {
    return this.assignmentService.findAllForCoach(
      organization,
      pageOptionsDto,
      true,
      classInstance,
      classTopic,
    );
  }

  @Get('coach/distinct')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  @ApiOperation({ summary: 'Get all distinct assignments for coach' })
  @ApiPaginatedResponse(AssignmentDto)
  async findDistinctForCoach(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Query() pageOptionsDto: AssignmentPaginationDto,
  ): Promise<PageDto<AssignmentDto>> {
    return this.assignmentService.findAllForCoachDistinct(
      organization,
      pageOptionsDto,
      classInstance,
      classTopic,
    );
  }

  @Get('coach/group-daily')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  @ApiOperation({ summary: 'Get all assignments for coach grouped daily' })
  @ApiResponse({
    status: 200,
    description: 'All assignments for student grouped daily',
    type: [AssignmentsByDateDto],
  })
  async findFilteredForCoachGroupDaily(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Query('dueDateFrom') dueDateFrom: string,
    @Query('dueDateTo') dueDateTo: string,
  ): Promise<AssignmentsByDateDto[]> {
    return this.assignmentService.findAllForCoachGroupDaily(
      organization,
      dueDateFrom,
      dueDateTo,
      true,
      classInstance,
      classTopic,
    );
  }

  @Get('student/:assignmentId')
  @UseAssignment()
  @ApiOperation({ summary: 'Get one assignment for student' })
  @ApiResponse({
    status: 200,
    description: 'The found record',
    type: AssignmentDto,
  })
  async findOneForStudent(
    @Organization() organization: OrganizationDto,
    @Assignment() assignment: AssignmentDto,
    @User() user: UserDto,
  ): Promise<AssignmentDto> {
    // Check if user can access this assignment (enforces isFree check for unsubscribed users)
    await this.assignmentService.canUserAccessAssignment(
      organization,
      user.id,
      assignment.id,
    );

    const documents = await this.documentService.getDocumentsForAssignment(
      organization,
      assignment.id,
      user.userType.id,
    );

    return {
      ...assignment,
      documents,
    };
  }

  @Patch('student/:assignmentId')
  @ApiOperation({ summary: 'Update an assignment' })
  @UseAssignment()
  @ApiResponse({
    status: 200,
    description: 'The assignment has been successfully updated.',
    type: AssignmentDto,
  })
  async update(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Assignment() assignment: AssignmentDto,
    @Body() updateAssignmentDto: UpdateAssignmentDto,
  ): Promise<AssignmentDto> {
    // Check if user can access this assignment (enforces isFree check for unsubscribed users)
    await this.assignmentService.canUserAccessAssignment(
      organization,
      user.id,
      assignment.id,
    );

    return this.assignmentService.update(
      assignment,
      updateAssignmentDto,
      null,
      classInstance,
      classTopic,
    );
  }

  @Patch('student/:assignmentId/mark-as-complete')
  @ApiOperation({ summary: 'Mark an assignment as complete' })
  @UseAssignment()
  @ApiResponse({
    status: 200,
    description: 'The assignment has been successfully marked as complete.',
    type: AssignmentDto,
  })
  async markAsComplete(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Assignment() assignment: AssignmentDto,
  ): Promise<AssignmentDto> {
    // Check if user can access this assignment (enforces isFree check for unsubscribed users)
    await this.assignmentService.canUserAccessAssignment(
      organization,
      user.id,
      assignment.id,
    );

    return this.assignmentService.markAsComplete(
      assignment,
      classInstance,
      classTopic,
    );
  }

  @Patch('student/:assignmentId/reset')
  @ApiOperation({ summary: 'Reset an assignment' })
  @UseAssignment()
  @ApiResponse({
    status: 200,
    description: 'The assignment has been successfully reset.',
    type: AssignmentDto,
  })
  async resetAssignment(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Assignment() assignment: AssignmentDto,
    @Query('studentId') studentId?: number,
  ): Promise<AssignmentDto> {
    // Check if user can access this assignment (enforces isFree check for unsubscribed users)
    await this.assignmentService.canUserAccessAssignment(
      organization,
      user.id,
      assignment.id,
    );
    Sentry.captureMessage('[reset] Start assignment reset', {
      extra: {
        studentId: studentId,
        assignmentId: assignment.id,
      },
    });

    return this.assignmentService.reset(
      assignment,
      classInstance,
      classTopic,
      studentId,
    );
  }

  @Post(':id/upload-files')
  @ApiOperation({ summary: 'Upload files to assignment' })
  @ApiResponse({
    status: 200,
    description: 'Upload files to assignment',
    type: [DocumentDto],
  })
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FilesInterceptor('files'))
  uploadFiles(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Param('id', ParseIntPipe) id: number,
    @Body() uploadAssignmentDocumentDto: UploadAssetDocumentsDto,
    @UploadedFiles() files: Express.Multer.File[],
  ): Promise<DocumentDto[]> {
    return this.assignmentService.uploadAssignmentDocuments(
      organization,
      id,
      files,
      uploadAssignmentDocumentDto,
    );
  }

  @Post(':id/link-document')
  @ApiOperation({ summary: 'Link document to assignment' })
  @ApiResponse({
    status: 200,
    description: 'Link document to assignment',
    type: StatusDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiBody({ type: LinkDocumentDto })
  async linkDocument(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Param('id', ParseIntPipe) id: number,
    @Body() linkDocumentDto: LinkDocumentDto,
  ): Promise<StatusDto> {
    return await this.documentService.linkDocument(
      organization,
      id,
      linkDocumentDto.documentId,
      DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
      linkDocumentDto.isDownloadable,
      linkDocumentDto.documentAccessPermissionId,
    );
  }
}
