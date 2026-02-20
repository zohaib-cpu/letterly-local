import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  HttpException,
  HttpStatus,
  Param,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { UserDto } from '../../../user/dto/user.dto';
import { JwtGuard } from '../../../auth/guards/jwt.guard';
import { User, UseUser } from '../../../user/decorators/user.decorator';
import {
  Organization,
  UseOrganization,
} from '../../../organizations/decorators/organization.decorator';
import { DocumentMultipartService } from '../../services/document/document-multipart.service';
import { InitiateUploadDto } from '../../dto/document-multipart/document-multipart-init.dto';
import { CompleteUploadDto } from '../../dto/document-multipart/document-multipart-complete.dto';
import { AbortUploadDto } from '../../dto/document-multipart/document-multipart-abort.dto';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { USER_TYPE } from '../../../user/constants/user-type.constant';
import { UserType } from '../../../auth/decorators/user-type.decorator';
import { RolesGuard } from '../../../auth/guards/roles.guard';
import { InitiateUploadResponseDto } from '../../dto/document-multipart/document-multipart-init-response.dto';
import { CompleteUploadResponseDto } from '../../dto/document-multipart/document-multipart-complete-response.dto';
import { AbortUploadResponseDto } from '../../dto/document-multipart/document-multipart-abort-response.dto';
import { DocumentService } from '../../services/document/document.service';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Documents Multipart')
@Controller('documents-multipart')
@UseGuards(RolesGuard)
@UserType([
  USER_TYPE.ADMINISTRATOR,
  USER_TYPE.SUPER_ADMINISTRATOR,
  USER_TYPE.LETTERLY_ADMINISTRATOR,
])
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class DocumentMultipartController {
  constructor(
    private readonly documentMultipartService: DocumentMultipartService,
    private readonly documentService: DocumentService,
  ) {}

  @Post('initiate')
  @ApiOperation({ summary: 'Initiate a multipart upload' })
  @ApiResponse({
    status: 200,
    description: 'The multipart upload has been successfully initiated.',
    type: InitiateUploadResponseDto,
  })
  async initiateUpload(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() initiateUploadDto: InitiateUploadDto,
  ): Promise<InitiateUploadResponseDto> {
    try {
      const { fileName, mimeType, partCount, isPublic, fileSize } =
        initiateUploadDto;

      const { uploadId, fileKey } =
        await this.documentMultipartService.initiateMultipartUpload(
          organization,
          fileName,
          mimeType,
          isPublic,
          fileSize,
        );

      const presignedUrls =
        await this.documentMultipartService.generatePresignedUrlsForParts(
          fileKey,
          uploadId,
          partCount,
        );

      return {
        uploadId,
        fileKey,
        presignedUrls,
      };
    } catch (error) {
      throw error;
    }
  }

  @Post('complete')
  @ApiOperation({ summary: 'Complete a multipart upload' })
  @ApiResponse({
    status: 200,
    description: 'The multipart upload has been successfully completed.',
    type: CompleteUploadResponseDto,
  })
  async completeUpload(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() completeUploadDto: CompleteUploadDto,
  ): Promise<CompleteUploadResponseDto> {
    try {
      const { fileKey, uploadId, parts, fileName, mimeType } =
        completeUploadDto;

      const result =
        await this.documentMultipartService.completeMultipartUpload(
          organization,
          mimeType,
          fileKey,
          fileName,
          uploadId,
          parts,
        );

      const document = await this.documentService.findOne(
        organization,
        result.id,
      );

      return {
        ...document,
        success: true,
        fileLocation: result.url,
        fileKey,
        fileName,
      };
    } catch (error) {
      throw new HttpException(
        `Failed to complete upload: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post('abort')
  @ApiOperation({ summary: 'Abort a multipart upload' })
  @ApiResponse({
    status: 200,
    description: 'The multipart upload has been successfully aborted.',
    type: AbortUploadResponseDto,
  })
  async abortUpload(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() abortUploadDto: AbortUploadDto,
  ): Promise<AbortUploadResponseDto> {
    try {
      const { fileKey, uploadId } = abortUploadDto;

      await this.documentMultipartService.abortMultipartUpload(
        fileKey,
        uploadId,
      );

      return {
        success: true,
        message: 'Upload aborted successfully',
      };
    } catch (error) {
      throw new HttpException(
        `Failed to abort upload: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Delete('remove/:id')
  @ApiOperation({ summary: 'Remove a multipart upload' })
  @ApiResponse({
    status: 204,
    description: 'The multipart upload has been successfully removed.',
  })
  async removeUpload(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Param('id') documentId: number,
  ): Promise<void> {
    await this.documentMultipartService.removeMultipartUpload(
      documentId,
      organization,
    );
  }
}
