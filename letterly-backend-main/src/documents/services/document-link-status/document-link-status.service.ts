import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { plainToInstance } from 'class-transformer';
import { DocumentLinkStatus } from '../../entities/document-link-status.entity';
import { DocumentLinkStatusDto } from '../../dto/document-link-status/document-link-status-type.dto';
import { DOCUMENT_LINK_STATUS_TYPE } from '../../constants/document-link-status-type.constant';

@Injectable()
export class DocumentLinkStatusService {
  constructor(
    @InjectRepository(DocumentLinkStatus)
    private readonly documentLinkStatusRepository: Repository<DocumentLinkStatus>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findOne(documentLinkId: number): Promise<DocumentLinkStatusDto> {
    const documentLinkStatus = await this.documentLinkStatusRepository.findOne({
      where: {
        id: documentLinkId,
      },
    });

    if (!documentLinkStatus) {
      throw new UnauthorizedException('Document link status not found');
    }

    return plainToInstance(DocumentLinkStatusDto, documentLinkStatus);
  }

  // Update document link status
  async markAsViewed(documentLinkId: number, userId: number): Promise<void> {
    await this.documentLinkStatusRepository.upsert(
      {
        documentLink: { id: documentLinkId },
        user: { id: userId },
        documentLinkStatusType: {
          id: DOCUMENT_LINK_STATUS_TYPE.DOWNLOADED,
        },
      },
      {
        conflictPaths: ['documentLinkStatusType', 'documentLink'],
      },
    );
  }
}
