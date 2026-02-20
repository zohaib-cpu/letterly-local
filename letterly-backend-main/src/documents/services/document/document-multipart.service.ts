import { Injectable } from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { DocumentService } from './document.service';
import { AwsS3Service } from '../../../aws/services/s3.service';
import { AbortMultipartUploadCommandOutput } from '@aws-sdk/client-s3';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { Document } from '../../entities/document.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryRunner, Repository } from 'typeorm';
import { DocumentTypeService } from '../document-type/document-type.service';
import { DOCUMENT_TYPE } from '../../constants/document-type.constant';
import { MuxService } from '../../../mux/mux.service';

@Injectable()
export class DocumentMultipartService {
  constructor(
    private readonly configService: ConfigService,
    private readonly documentService: DocumentService,
    private readonly s3Service: AwsS3Service,
    @InjectRepository(Document)
    private documentRepository: Repository<Document>,
    private readonly documentTypeService: DocumentTypeService,
    private readonly muxService: MuxService,
  ) {}

  async initiateMultipartUpload(
    organization: OrganizationDto,
    fileName: string,
    mimeType: string,
    isPublic: boolean = false,
    fileSize: number = undefined,
  ): Promise<{ uploadId: string; fileKey: string }> {
    const { documentTypeId } =
      await this.documentTypeService.validateByExtension(fileName, mimeType);

    if (fileSize !== undefined) {
      await this.documentService.validateFileSize(
        organization,
        fileSize,
        documentTypeId,
      );
    }

    return await this.s3Service.initiateMultipartUpload(
      `${organization.documentBucket.bucketName}`,
      fileName,
      mimeType,
      documentTypeId,
      Number(documentTypeId) === DOCUMENT_TYPE.MOVIE ? true : isPublic,
    );
  }

  async generatePresignedUrlsForParts(
    fileKey: string,
    uploadId: string,
    partCount: number,
  ): Promise<{ partNumber: number; signedUrl: string }[]> {
    return await this.s3Service.generatePresignedUrlsForParts(
      fileKey,
      uploadId,
      partCount,
    );
  }

  async completeMultipartUpload(
    organization: OrganizationDto,
    contentType: string,
    fileKey: string,
    fileName: string,
    uploadId: string,
    parts: { PartNumber: number; ETag: string }[],
  ): Promise<Document> {
    const queryRunner =
      this.documentRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const result = await this.s3Service.completeMultipartUpload(
        fileKey,
        uploadId,
        parts,
      );

      const { documentTypeId } =
        await this.documentTypeService.validateByExtension(
          fileName,
          contentType,
        );

      const document = await this.documentService.createMultipartDocument(
        organization,
        {
          fileKey,
          fileName,
          fileLocation: result.Location,
          documentTypeId,
          contentType,
        },
        queryRunner,
      );

      if (Number(documentTypeId) === DOCUMENT_TYPE.MOVIE) {
        const muxVideo = await this.muxService.uploadAssetFromUrl(
          result.Location,
          `Document ${document.id} - ${document.title} | Loaded from AWS S3`,
          false,
        );

        await queryRunner.manager.update(
          Document,
          { id: document.id },
          {
            videoId: muxVideo.playback_ids[0].id,
            videoAssetId: muxVideo.id,
          },
        );
      }

      await queryRunner.commitTransaction();

      return { ...document, url: result.Location };
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async abortMultipartUpload(
    fileKey: string,
    uploadId: string,
  ): Promise<AbortMultipartUploadCommandOutput> {
    return await this.s3Service.abortMultipartUpload(fileKey, uploadId);
  }

  async removeMultipartUpload(
    documentId: number,
    organization: OrganizationDto,
    queryRunner?: QueryRunner,
  ): Promise<boolean> {
    const document = await this.documentService.findOne(
      organization,
      documentId,
    );
    await this.documentService.removeDocument(document.id, queryRunner);

    return true;
  }
}
