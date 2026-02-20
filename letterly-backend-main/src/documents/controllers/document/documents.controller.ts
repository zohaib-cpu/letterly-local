import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  Post,
  Query,
  Res,
  StreamableFile,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { DocumentService } from '../../services/document/document.service';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiConsumes,
  ApiTags,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { CreateExternalDocumentDto } from '../../dto/document/create-external-document.dto';
import { UserDto } from '../../../user/dto/user.dto';
import { CreateUploadDocumentDto } from '../../dto/document/create-upload-document.dto';
import { DocumentDto } from '../../dto/document/document.dto';
import { ApiPaginatedResponse } from '../../../common/decorators/api-paginated-response.decorator';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { DOCUMENT_ACCESS_PERMISSION } from '../../constants/document-access-permission.constant';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { User, UseUser } from '../../../user/decorators/user.decorator';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { DocumentLinkService } from '../../services/document-link/document-link.service';
import { DocumentLinkStatusService } from '../../services/document-link-status/document-link-status.service';
import { StatusDto } from '../../../common/dto/status.dto';
import { UserReq } from '../../../auth/types/user-req.type';
import { DOCUMENT_LINK_ID_TYPE } from '../../constants/document-link-id-type.constant';
import { Response } from 'express';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Documents')
@Controller('documents')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class DocumentsController {
  constructor(
    private readonly documentService: DocumentService,
    private readonly documentLinkService: DocumentLinkService,
    private readonly documentLinkStatusService: DocumentLinkStatusService,
  ) {}

  @Post('external')
  @ApiOperation({ summary: 'Create an external document (link or video)' })
  @ApiResponse({
    status: 201,
    description: 'The external document has been successfully created.',
  })
  async createExternalDocument(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() createExternalDocumentDto: CreateExternalDocumentDto,
  ): Promise<any> {
    return this.documentService.uploadExternalDocument(
      organization,
      createExternalDocumentDto,
      user.id,
    );
  }

  @Post('internal')
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
        ...CreateUploadDocumentDto,
      },
    },
  })
  @ApiOperation({ summary: 'Upload a new document' })
  @ApiResponse({
    status: 201,
    description: 'The document has been successfully uploaded.',
  })
  @ApiBody({
    description: 'Upload a document with metadata',
    type: CreateUploadDocumentDto,
  })
  async uploadFile(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @UploadedFile() file: Express.Multer.File,
    @Body() createUploadDocumentDto: CreateUploadDocumentDto,
  ): Promise<DocumentDto> {
    const document = await this.documentService.uploadInternalFile(
      organization,
      file,
      createUploadDocumentDto,
      DOCUMENT_ACCESS_PERMISSION.PRIVATE,
    );

    return document;
  }

  @Get()
  @ApiOperation({ summary: 'Get all documents' })
  @ApiPaginatedResponse(DocumentDto)
  async findAll(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query() pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentDto>> {
    return this.documentService.findAll(organization, pageOptionsDto);
  }

  @Get('direct/:id')
  async getDocument(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') id: number,
    @Res() res: Response,
  ): Promise<void | StreamableFile> {
    const document = await this.documentService.findOneWithoutDto(
      organization,
      user,
      id,
    );

    if (document?.url || document?.videoUrl) {
      return res.redirect(document.url || document.videoUrl);
    }

    const file = await this.documentService.getDocumentFromS3(id);

    res.set({
      'Content-Type': document.documentMimeType,
      'Content-Disposition':
        document.documentType.contentDisposition || 'inline',
      'Content-Length': file.file.length,
    });

    res.send(file.file);

    return new StreamableFile(file.file, {
      type: document.documentMimeType,
      disposition: document.documentType.contentDisposition || 'inline',
    });
  }

  @Get('link/:id')
  async getLink(
    @Param('id') id: number,
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Res() res: Response,
  ): Promise<void | StreamableFile> {
    const documentLink = await this.documentLinkService.findOne(
      organization,
      user,
      id,
    );

    const document = await this.documentService.findOneWithoutDto(
      organization,
      user,
      documentLink.document.id,
    );

    if (document?.url || document?.videoUrl) {
      return res.redirect(document.url || document.videoUrl);
    }

    const file = await this.documentService.getDocumentFromS3(
      documentLink.document.id,
    );

    await this.documentLinkStatusService.markAsViewed(documentLink.id, user.id);

    res.set({
      'Content-Type': documentLink.document.documentMimeType,
      'Content-Disposition':
        documentLink.document.documentType.contentDisposition || 'inline',
      'Content-Length': file.file.length,
    });

    res.send(file.file);

    return new StreamableFile(file.file, {
      type: documentLink.document.documentMimeType,
      disposition:
        documentLink.document.documentType.contentDisposition || 'inline',
    });
  }

  // Upload file to assignment
  @Post('upload-file-to-assignment')
  @ApiOperation({ summary: 'Upload file to assignment' })
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiResponse({
    status: 200,
    description: 'Upload file to assignment',
    type: StatusDto,
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        assignmentId: {
          type: 'number',
        },
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  uploadFileToAssignment(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: { assignmentId: number },
  ): any {
    return this.documentService.uploadInternalFile(
      organization,
      file,
      {
        published: true,
        title: `Assignment file`,
      } as CreateUploadDocumentDto,
      DOCUMENT_ACCESS_PERMISSION.STUDENT,
      DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
      body.assignmentId,
    );
  }
}
