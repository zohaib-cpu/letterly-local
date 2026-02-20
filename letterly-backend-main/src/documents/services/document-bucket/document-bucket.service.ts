import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { DocumentBucket } from '../../entities/document-bucket.entity';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { DocumentBucketDto } from '../../dto/document-bucket/document-bucket.dto';
import { generateRandomString } from '../../../helpers/string';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { UserDto } from '../../../user/dto/user.dto';

@Injectable()
export class DocumentBucketService {
  constructor(
    @InjectRepository(DocumentBucket)
    private readonly documentBucketRepository: Repository<DocumentBucket>,
    private eventEmitter: EventEmitter2,
  ) {}

  async createForOrganization(
    organization: OrganizationDto,
    transactionalEntityManager?: EntityManager,
  ): Promise<DocumentBucketDto> {
    if (!transactionalEntityManager) {
      transactionalEntityManager = this.documentBucketRepository.manager;
    }

    const bucketFolder = `org-${organization.id}-${generateRandomString(3)}-${Date.now()}`;

    const documentBucket = transactionalEntityManager.create(DocumentBucket, {
      bucketName: bucketFolder,
      bucketId: bucketFolder,
      organization: organization,
    });

    await transactionalEntityManager.save(documentBucket);

    // Emit event
    this.eventEmitter.emit('document-bucket.created', documentBucket);

    return documentBucket;
  }

  async createForUser(
    organization: OrganizationDto,
    user: UserDto,
  ): Promise<DocumentBucketDto> {
    const bucketFolder = `${organization.documentBucket.bucketName}/usr-${user.platformId}}`;

    const documentBucket = this.documentBucketRepository.create({
      bucketName: bucketFolder,
      bucketId: bucketFolder,
      organization: organization,
    });

    await this.documentBucketRepository.save(documentBucket);

    // Emit event
    this.eventEmitter.emit('document-bucket.created', documentBucket);

    return documentBucket;
  }
}
