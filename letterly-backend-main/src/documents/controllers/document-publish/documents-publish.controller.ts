import {
  ClassSerializerInterceptor,
  Controller,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
  UseInterceptors,
  UploadedFiles,
  Body,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiBearerAuth,
  ApiParam,
  ApiConsumes,
} from '@nestjs/swagger';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { User, UseUser } from '../../../user/decorators/user.decorator';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { DocumentPublishService } from '../../services/document-publish/document-publish.service';
import { DocumentPublishDto } from '../../dto/document-publish/document-publish.dto';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { UserReq } from '../../../auth/types/user-req.type';
import { RolesGuard } from '../../../auth/guards/roles.guard';
import { USER_TYPE } from '../../../user/constants/user-type.constant';
import { UserType } from '../../../auth/decorators/user-type.decorator';
import { DocumentTagDto } from '../../dto/document-tag/document-tag.dto';
import { DocumentTagService } from '../../services/document-tag/document-tag.service';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Document Publish')
@Controller('document-publish')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class DocumentsPublishController {
  constructor(
    private readonly documentPublishService: DocumentPublishService,
    private readonly documentTagService: DocumentTagService,
  ) {}

  groupFiles(
    files: Express.Multer.File[],
  ): Record<string, Express.Multer.File[]> {
    return files?.reduce(
      (acc, file) => {
        if (!acc[file.fieldname]) {
          acc[file.fieldname] = [];
        }
        acc[file.fieldname].push(file);
        return acc;
      },
      {} as Record<string, Express.Multer.File[]>,
    );
  }

  @Post(':id')
  @ApiOperation({ summary: 'Publish document to WordPress' })
  @ApiParam({
    name: 'id',
    description: 'Document or submission ID',
    example: '1',
  })
  @ApiResponse({
    status: 201,
    description: 'The document has been successfully published.',
  })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(AnyFilesInterceptor())
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async publishDocument(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Param('id', ParseIntPipe) id: number,
    @Body() documentPublishDto: DocumentPublishDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ): Promise<DocumentTagDto[]> {
    try {
      const groupedFiles = this.groupFiles(files);

      return this.documentPublishService.publishDocument(
        organization,
        id,
        documentPublishDto,
        groupedFiles,
      );
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new NotFoundException('Document not found');
      }
      throw error;
    }
  }

  @Post(':id/update')
  @ApiOperation({ summary: 'Update published document on WordPress' })
  @ApiParam({
    name: 'id',
    description: 'Document or submission ID',
    example: '1',
  })
  @ApiResponse({
    status: 200,
    description: 'The document has been successfully updated.',
  })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(AnyFilesInterceptor())
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async updateDocument(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Param('id', ParseIntPipe) id: number,
    @Body() documentPublishDto: DocumentPublishDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ): Promise<DocumentTagDto[]> {
    try {
      const groupedFiles = this.groupFiles(files);

      return this.documentPublishService.updateDocument(
        organization,
        id,
        documentPublishDto,
        groupedFiles,
      );
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw new NotFoundException('Document not found');
      }
      throw error;
    }
  }
}
