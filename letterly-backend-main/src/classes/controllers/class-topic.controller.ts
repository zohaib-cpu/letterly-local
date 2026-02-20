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
import { User, UseUser } from '../../user/decorators/user.decorator';
import { UserDto } from '../../user/dto/user.dto';
import { Classes, UseClass } from '../decorators/classes.decorator';
import { ClassTopicSearchAdminDto } from '../dto/class-topic/class-topic-search-admin.dto';
import { ClassTopicSearchDto } from '../dto/class-topic/class-topic-search.dto';
import { ClassTopicDto } from '../dto/class-topic/class-topic.dto';
import { CreateClassTopicDto } from '../dto/class-topic/create-class-topic.dto';
import { UpdateClassTopicDto } from '../dto/class-topic/update-class-topic.dto';
import { ClassDto } from '../dto/class/classes.dto';
import { ClassTopicService } from '../services/class-topic.service';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Class Topics')
@UseClass()
@UseOrganization()
@UseUser()
@Controller('classes/:classId/class-topics')
@UseGuards(JwtGuard)
@ApiBearerAuth()
export class ClassTopicController {
  constructor(
    private readonly classTopicService: ClassTopicService,
    private readonly documentService: DocumentService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new class topic' })
  @ApiResponse({
    status: 201,
    description: 'The class topic has been successfully created.',
    type: ClassTopicDto,
  })
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'image', maxCount: 1 },
      { name: 'classTopicCoachFiles', maxCount: 10 },
      { name: 'classTopicStudentFiles', maxCount: 10 },
    ]),
  )
  @ApiConsumes('multipart/form-data')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  create(
    @Organization() organization: OrganizationDto,
    @Classes() classInstance: ClassDto,
    @User() user: UserDto,
    @Body() createClassTopicDto: CreateClassTopicDto,
    @UploadedFiles()
    files?: {
      image?: Express.Multer.File[];
      classTopicCoachFiles?: Express.Multer.File[];
      classTopicStudentFiles?: Express.Multer.File[];
    },
  ): Promise<ClassTopicDto> {
    return this.classTopicService.create(
      organization,
      classInstance,
      createClassTopicDto,
      files,
    );
  }

  @Get()
  @ApiOperation({ summary: 'Get all class topics' })
  @ApiPaginatedResponse(ClassTopicDto)
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  findAll(
    @Organization() organization: OrganizationDto,
    @Classes() classInstance: ClassDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: ClassTopicSearchAdminDto,
  ): Promise<PageDto<ClassTopicDto>> {
    return this.classTopicService.findAll(
      organization,
      pageOptionsDto,
      classInstance,
    );
  }

  @Get('student')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.STUDENT, USER_TYPE.PARENT, USER_TYPE.GUARDIAN])
  @ApiOperation({ summary: 'Get all ClassTopics for student' })
  @ApiPaginatedResponse(ClassTopicDto)
  async findAllForStudent(
    @Organization() organization: OrganizationDto,
    @Classes() classInstance: ClassDto,
    @User() user: UserDto,
    @Query() classTopicSearchDto: ClassTopicSearchDto,
  ): Promise<PageDto<ClassTopicDto>> {
    return this.classTopicService.findAllForStudent(
      organization,
      classInstance,
      classTopicSearchDto,
    );
  }

  @Get('coach')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  @ApiOperation({ summary: 'Get all ClassTopics for coach' })
  @ApiPaginatedResponse(ClassTopicDto)
  async findAllForCoach(
    @Organization() organization: OrganizationDto,
    @Classes() classInstance: ClassDto,
    @User() user: UserDto,
    @Query() classTopicSearchDto: ClassTopicSearchDto,
  ): Promise<PageDto<ClassTopicDto>> {
    return this.classTopicService.findAllForCoach(
      organization,
      classTopicSearchDto,
      true,
      classInstance,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a class topic by id' })
  @ApiResponse({
    status: 200,
    description: 'The found record',
    type: ClassTopicDto,
  })
  async findOne(
    @Organization() organization: OrganizationDto,
    @Classes() classInstance: ClassDto,
    @User() user: UserDto,
    @Param('id') id: string,
  ): Promise<ClassTopicDto> {
    const classTopic = await this.classTopicService.findOne(
      organization,
      classInstance,
      +id,
    );

    const documents = await this.documentService.getDocumentsForClassTopic(
      organization,
      +id,
      user.userType.id,
    );

    return {
      ...classTopic,
      documents,
    };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a class topic' })
  @ApiResponse({
    status: 200,
    description: 'The class topic has been successfully updated.',
    type: ClassTopicDto,
  })
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'image', maxCount: 1 },
      { name: 'classTopicCoachFiles', maxCount: 10 },
      { name: 'classTopicStudentFiles', maxCount: 10 },
    ]),
  )
  @ApiConsumes('multipart/form-data')
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  update(
    @Organization() organization: OrganizationDto,
    @Classes() classInstance: ClassDto,
    @User() user: UserDto,
    @Param('id') id: string,
    @Body() updateClassTopicDto: UpdateClassTopicDto,
    @UploadedFiles()
    files?: {
      image?: Express.Multer.File[];
      classTopicCoachFiles?: Express.Multer.File[];
      classTopicStudentFiles?: Express.Multer.File[];
    },
  ): Promise<ClassTopicDto> {
    return this.classTopicService.update(
      organization,
      classInstance,
      +id,
      updateClassTopicDto,
      files,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a class topic' })
  @ApiResponse({
    status: 204,
    description: 'The class topic has been successfully deleted.',
  })
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  remove(
    @Organization() organization: OrganizationDto,
    @Classes() classInstance: ClassDto,
    @User() user: UserDto,
    @Param('id') id: string,
  ): Promise<void> {
    return this.classTopicService.remove(organization, classInstance, +id);
  }

  @Post(':id/upload-file')
  @ApiOperation({ summary: 'Upload file to class topic' })
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiResponse({
    status: 200,
    description: 'Upload file to class topic',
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
    @Body() uploadClassTopicDocumentDto: UploadAssetDocumentDto,
  ): Promise<DocumentDto> {
    return await this.classTopicService.uploadClassTopicDocument(
      organization,
      id,
      file,
      uploadClassTopicDocumentDto,
    );
  }

  @Post(':id/link-document')
  @ApiOperation({ summary: 'Link document to class topic (lesson)' })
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
      DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
      linkDocumentDto.isDownloadable,
      linkDocumentDto.documentAccessPermissionId,
    );
  }
}
