import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { AwsS3Service } from '../../aws/services/s3.service';
import { DocumentBucket } from '../entities/document-bucket.entity';

@Injectable()
export class DocumentBucketListener {
  constructor(private readonly s3Service: AwsS3Service) {}

  @OnEvent('document-bucket.created')
  async handleBucketCreatedEvent(documentBucket: DocumentBucket) {
    await this.s3Service.createFolder(documentBucket.bucketName);
  }
}
