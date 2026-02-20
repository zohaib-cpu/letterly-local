import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { DocumentVideo } from '../../entities/document-video.entity';
import { MuxService } from '../../../mux/mux.service';
import { plainToInstance } from 'class-transformer';
import { DocumentVideoDto } from '../../dto/document-video/document-video.dto';

@Injectable()
export class DocumentVideoService {
  constructor(
    @InjectRepository(DocumentVideo)
    private readonly documentVideoRepository: Repository<DocumentVideo>,
    private readonly muxService: MuxService,
    private eventEmitter: EventEmitter2,
  ) {}

  async createForOrganization(
    organization: OrganizationDto,
    transactionalEntityManager?: EntityManager,
  ): Promise<DocumentVideoDto> {
    if (!transactionalEntityManager) {
      transactionalEntityManager = this.documentVideoRepository.manager;
    }

    const signingKey = await this.muxService.createKey();

    const documentVideo = transactionalEntityManager.create(DocumentVideo, {
      signingKeyId: signingKey.id,
      signingKeySecret: signingKey.private_key,
      organization: organization,
    });

    await transactionalEntityManager.save(documentVideo);

    // Emit event
    this.eventEmitter.emit('document-video.created', documentVideo);

    return plainToInstance(DocumentVideoDto, documentVideo, {
      excludeExtraneousValues: true,
    });
  }
}
