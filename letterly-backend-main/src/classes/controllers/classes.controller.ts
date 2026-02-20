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
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  FileFieldsInterceptor,
  FileInterceptor,
} from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { UserReq } from '../../auth/types/user-req.type';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
import { PageDto } from '../../common/dto/page.dto';
import { StatusDto } from '../../common/dto/status.dto';
import { UploadAssetDocumentDto } from '../../common/dto/upload-asset-document.dto';
import { DOCUMENT_LINK_ID_TYPE } from '../../documents/constants/document-link-id-type.constant';
import { DocumentDto } from '../../documents/dto/document/document.dto';
import { LinkDocumentDto } from '../../documents/dto/document/link-document.dto';
import { DocumentService } from '../../documents/services/document/document.service';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UseUser, User } from '../../user/decorators/user.decorator';
import { SimpleUserDto } from '../../user/dto/simple-user.dto';
import { UserDto } from '../../user/dto/user.dto';
import { ClassSearchAdminDto } from '../dto/class/class-search-admin.dto';
import { ClassSearchDto } from '../dto/class/class-search.dto';
import { ClassInMenuDto } from '../dto/class/classes-in-menu.dto';
import { ClassDto } from '../dto/class/classes.dto';
import { CreateClassDto } from '../dto/class/create-class.dto';
import { UpdateClassDto } from '../dto/class/update-class.dto';
import { ClassService } from '../services/classes.service';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Classes')
@Controller('classes')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class ClassController {
  constructor(
    private readonly classService: ClassService,
    private readonly documentService: DocumentService,
  ) {}

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'iconPicture', maxCount: 1 },
      { name: 'smallPicture', maxCount: 1 },
      { name: 'largePicture', maxCount: 1 },
      { name: 'classCoachFiles', maxCount: 10 },
      { name: 'classStudentFiles', maxCount: 10 },
    ]),
  )
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Create a new class' })
  @ApiResponse({
    status: 201,
    description: 'The class has been successfully created.',
    type: ClassDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async create(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() createClassDto: CreateClassDto,
    @UploadedFiles()
    files?: {
      iconPicture?: Express.Multer.File[];
      smallPicture?: Express.Multer.File[];
      largePicture?: Express.Multer.File[];
      classCoachFiles?: Express.Multer.File[];
      classStudentFiles?: Express.Multer.File[];
    },
  ): Promise<ClassDto> {
    return this.classService.create(organization, createClassDto, files);
  }

  @Get()
  @ApiOperation({ summary: 'Get all classes' })
  @ApiPaginatedResponse(ClassDto)
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async findAll(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: ClassSearchAdminDto,
  ): Promise<PageDto<ClassDto>> {
    return await this.classService.findAll(organization, pageOptionsDto);
  }

  @Get('student')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.STUDENT,
    USER_TYPE.PARENT,
    USER_TYPE.GUARDIAN,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Get all classes for student' })
  @ApiPaginatedResponse(ClassDto)
  async findAllForStudent(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: ClassSearchDto,
  ): Promise<PageDto<ClassDto>> {
    return this.classService.findAllForStudent(organization, pageOptionsDto);
  }

  @Get('student/menu')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.STUDENT,
    USER_TYPE.PARENT,
    USER_TYPE.GUARDIAN,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({ summary: 'Get all classes for student menu' })
  @ApiResponse({
    status: 200,
    description: 'List of classes for student menu',
    type: [ClassInMenuDto],
  })
  async findAllForStudentMenu(
    @Organization() organization: OrganizationDto,
  ): Promise<ClassInMenuDto[]> {
    return this.classService.findAllForStudentMenu(organization);
  }

  @Get('student/subscription')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.STUDENT,
    USER_TYPE.PARENT,
    USER_TYPE.GUARDIAN,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({
    summary: 'Get all classes in subscription programs (regardless of enrollment)',
  })
  @ApiPaginatedResponse(ClassDto)
  async findAllSubscriptionProgramClasses(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<ClassDto>> {
    return this.classService.findAllSubscriptionProgramClasses(
      organization,
      pageOptionsDto,
    );
  }

  @Get('student/subscription/status')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.STUDENT,
    USER_TYPE.PARENT,
    USER_TYPE.GUARDIAN,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({
    summary: 'Check if user has active subscription in organization',
  })
  @ApiResponse({
    status: 200,
    description: 'Subscription status',
    schema: {
      type: 'object',
      properties: {
        hasSubscription: { type: 'boolean' },
      },
    },
  })
  async getSubscriptionStatus(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
  ): Promise<{ hasSubscription: boolean }> {
    const hasSubscription = await this.classService.hasActiveSubscription(
      user.id,
      organization.id,
    );
    return { hasSubscription };
  }

  @Get('student/:id/available')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.STUDENT,
    USER_TYPE.PARENT,
    USER_TYPE.GUARDIAN,
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @ApiOperation({
    summary: 'Get all available classes for student (not enrolled)',
  })
  @ApiResponse({
    status: 200,
    description: 'List of available classes',
    type: [ClassDto],
  })
  async findAvailableForStudent(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id', ParseIntPipe) studentId: number,
    @Query() pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<ClassDto>> {
    return this.classService.findAvailableForStudent(
      organization,
      studentId,
      pageOptionsDto,
    );
  }

  @Get('coach')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  @ApiOperation({ summary: 'Get all classes for coach' })
  @ApiPaginatedResponse(ClassDto)
  async findAllForCoach(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: ClassSearchDto,
  ): Promise<PageDto<ClassDto>> {
    return this.classService.findAllForCoach(organization, pageOptionsDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a class by id' })
  @ApiResponse({
    status: 200,
    description: 'The found record',
    type: ClassDto,
  })
  async findOne(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ClassDto> {
    return await this.classService.findOne(organization, +id);
  }

  @Patch(':id')
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'iconPicture', maxCount: 1 },
      { name: 'smallPicture', maxCount: 1 },
      { name: 'largePicture', maxCount: 1 },
      { name: 'classCoachFiles', maxCount: 10 },
      { name: 'classStudentFiles', maxCount: 10 },
    ]),
  )
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Update a class' })
  @ApiResponse({
    status: 200,
    description: 'The class has been successfully updated.',
    type: ClassDto,
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async update(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateClassDto: UpdateClassDto,
    @UploadedFiles()
    files?: {
      iconPicture?: Express.Multer.File[];
      smallPicture?: Express.Multer.File[];
      largePicture?: Express.Multer.File[];
      classCoachFiles?: Express.Multer.File[];
      classStudentFiles?: Express.Multer.File[];
    },
  ): Promise<ClassDto> {
    return await this.classService.update(
      organization,
      +id,
      updateClassDto,
      files,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a class' })
  @ApiResponse({
    status: 204,
    description: 'The class has been successfully deleted.',
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async remove(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.classService.remove(organization, +id);
  }

  @Post(':id/upload-file')
  @ApiOperation({ summary: 'Upload file to class' })
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiResponse({
    status: 200,
    description: 'Upload file to class',
    type: DocumentDto,
  })
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  @ApiBody({ type: UploadAssetDocumentDto })
  async uploadFile(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
    @Body() uploadClassDocumentDto: UploadAssetDocumentDto,
  ): Promise<DocumentDto> {
    return await this.classService.uploadClassDocument(
      organization,
      id,
      file,
      uploadClassDocumentDto,
    );
  }

  @Get(':id/students')
  @ApiOperation({ summary: 'Get students enrolled in a class' })
  @ApiResponse({
    status: 200,
    description: 'List of students enrolled in the class',
    type: [SimpleUserDto],
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
    USER_TYPE.COACH,
  ])
  async getStudentsForClass(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<SimpleUserDto[]> {
    return await this.classService.findStudentsForClass(organization, id);
  }

  @Post(':id/link-document')
  @ApiOperation({ summary: 'Link document to class' })
  @ApiResponse({
    status: 200,
    description: 'Link document to class',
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
      DOCUMENT_LINK_ID_TYPE.CLASS,
      linkDocumentDto.isDownloadable,
      linkDocumentDto.documentAccessPermissionId,
    );
  }
}
