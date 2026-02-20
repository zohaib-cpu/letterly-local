import {
  BadRequestException,
  Injectable,
  Logger,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
  GetObjectCommand,
  GetObjectTaggingCommand,
  CompleteMultipartUploadCommand,
  AbortMultipartUploadCommand,
  CreateMultipartUploadCommand,
  UploadPartCommand,
  CompleteMultipartUploadCommandOutput,
  AbortMultipartUploadCommandOutput,
  CopyObjectCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { generateRandomString } from '../../helpers/string';
import { DOCUMENT_TYPE } from '../../documents/constants/document-type.constant';
import { CacheManagerService } from '../../cache/cache.service';

@Injectable()
export class AwsS3Service implements OnModuleInit {
  private logger = new Logger(AwsS3Service.name);
  private s3Client: S3Client;
  private bucket: string;
  private expireTime: number;
  constructor(
    private configService: ConfigService,
    private readonly cacheManager: CacheManagerService,
  ) {}

  onModuleInit() {
    this.bucket = this.configService.get<string>('AWS_S3_BUCKET');
    if (!this.bucket) {
      this.logger.error(
        'AWS_S3_BUCKET environment variable is not set. S3 operations will fail.',
      );
    }
    this.expireTime = 3600;
    const region =
      this.configService.get<string>('AWS_REGION') ||
      process.env.AWS_REGION ||
      'us-east-1';
    this.s3Client = new S3Client({
      region,
      credentials: {
        accessKeyId: this.configService.get<string>('AWS_ACCESS_KEY_ID'),
        secretAccessKey: this.configService.get<string>(
          'AWS_SECRET_ACCESS_KEY',
        ),
      },
    });
  }

  async uploadFile(
    key: string,
    body: Buffer,
    contentType?: string,
    isPublic?: boolean,
  ): Promise<string> {
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
      ACL: isPublic ? 'public-read' : 'private', // @TODO: Ask Max about it?
    });

    await this.s3Client.send(command);

    return `https://${this.bucket}.s3.amazonaws.com/${key}`;
  }

  async cloneFile(
    sourceKey: string,
    destinationKey: string,
    isPublic?: boolean,
  ) {
    try {
      const command = new CopyObjectCommand({
        Bucket: this.bucket,
        CopySource: `${this.bucket}/${sourceKey}`,
        Key: destinationKey,
        ACL: isPublic ? 'public-read' : 'private',
      });

      await this.s3Client.send(command);

      return true;
    } catch (error) {
      this.logger.error(
        `Error cloning file ${sourceKey} to ${destinationKey}: ${error}`,
      );

      return false;
    }
  }

  async createFolder(key: string) {
    return await this.uploadFile(key + '/', null, null);
  }

  async getSignedUrl(key: string, expiresIn: number = 3600): Promise<string> {
    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });

    return getSignedUrl(this.s3Client, command, { expiresIn });
  }

  async getFileUrl(key: string): Promise<string> {
    return `https://${this.bucket}.s3.us-east-1.amazonaws.com/${key}`;
  }

  async deleteFile(key: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });

    await this.s3Client.send(command);
  }

  async listFiles(prefix?: string) {
    const command = new ListObjectsV2Command({
      Bucket: this.bucket,
      Prefix: prefix,
    });

    const response = await this.s3Client.send(command);
    return response.Contents;
  }

  async isInfected(key: string, ownerId: string | number): Promise<boolean> {
    const command = new GetObjectTaggingCommand({
      Bucket: this.bucket,
      Key: key,
    });

    try {
      const response = await this.s3Client.send(command);
      const malwareScanTag = response.TagSet?.find(
        (tag) => tag.Key === 'GuardDutyMalwareScanStatus',
      );

      if (!malwareScanTag) {
        return null;
      }

      if (malwareScanTag.Value === 'THREATS_FOUND') {
        this.logger.error(
          `Found threats in the file: ${key} sent by: ${ownerId}`,
        );
      }

      return malwareScanTag.Value === 'THREATS_FOUND';
    } catch (error) {
      return false;
    }
  }

  async getFile(key: string): Promise<Buffer> {
    if (!this.bucket) {
      throw new BadRequestException(
        'S3 bucket is not configured. Please set AWS_S3_BUCKET environment variable.',
      );
    }

    const cacheKey = `s3_file_${key}`;
    const cachedFile = await this.cacheManager.get<Buffer>(cacheKey);

    if (cachedFile) {
      return cachedFile;
    }

    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: key,
    });

    const response = await this.s3Client.send(command);

    if (await this.isInfected(key, 'system')) {
      throw new BadRequestException(
        'File cannot be downloaded because it is infected with malware',
      );
    }

    const fileBuffer = Buffer.from(await response.Body.transformToByteArray());

    await this.cacheManager.set(cacheKey, fileBuffer, 30 * 1000);

    return fileBuffer;
  }

  async initiateMultipartUpload(
    folderName: string,
    fileName: string,
    mimeType: string,
    documentTypeId: number,
    isPublic?: boolean,
  ): Promise<{ uploadId: string; fileKey: string }> {
    try {
      // Generate a unique file key
      const fileKey = `${folderName}/${generateRandomString(10, {
        withNumbers: true,
      })}-${fileName}`;

      // Create a multipart upload
      const createCommand = new CreateMultipartUploadCommand({
        Bucket: this.bucket,
        Key: fileKey,
        ContentType: mimeType,
        ACL:
          Number(documentTypeId) === DOCUMENT_TYPE.MOVIE
            ? 'public-read'
            : isPublic
              ? 'public-read'
              : 'private',
      });

      const { UploadId } = await this.s3Client.send(createCommand);

      return {
        uploadId: UploadId,
        fileKey,
      };
    } catch (error) {
      throw new BadRequestException(
        `Failed to initiate upload: ${error.message}`,
      );
    }
  }

  async generatePresignedUrlsForParts(
    fileKey: string,
    uploadId: string,
    partCount: number,
  ): Promise<{ partNumber: number; signedUrl: string }[]> {
    const presignedUrls = [];

    for (let partNumber = 1; partNumber <= partCount; partNumber++) {
      const command = new UploadPartCommand({
        Bucket: this.bucket,
        Key: fileKey,
        UploadId: uploadId,
        PartNumber: partNumber,
      });

      try {
        const signedUrl = await getSignedUrl(this.s3Client, command, {
          expiresIn: this.expireTime,
        });

        presignedUrls.push({
          partNumber,
          signedUrl,
        });
      } catch (error) {
        console.error(
          `Error generating presigned URL for part ${partNumber}:`,
          error,
        );
        throw error;
      }
    }

    return presignedUrls;
  }

  async completeMultipartUpload(
    fileKey: string,
    uploadId: string,
    parts: { PartNumber: number; ETag: string }[],
  ): Promise<CompleteMultipartUploadCommandOutput> {
    const command = new CompleteMultipartUploadCommand({
      Bucket: this.bucket,
      Key: fileKey,
      UploadId: uploadId,
      MultipartUpload: { Parts: parts },
    });

    return this.s3Client.send(command);
  }

  async abortMultipartUpload(
    fileKey: string,
    uploadId: string,
  ): Promise<AbortMultipartUploadCommandOutput> {
    const command = new AbortMultipartUploadCommand({
      Bucket: this.bucket,
      Key: fileKey,
      UploadId: uploadId,
    });

    return this.s3Client.send(command);
  }
}
