import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocumentLikeSummary } from '../../entities/document-like-summary.entity';
import { UpsertDocumentLikeDto } from '../../dto/document-like/upsert-document-like.dto';

@Injectable()
export class DocumentLikeService {
  constructor(
    @InjectRepository(DocumentLikeSummary)
    private readonly documentLikeSummaryRepository: Repository<DocumentLikeSummary>,
  ) {}

  async findOneByDocument(documentId: number): Promise<DocumentLikeSummary> {
    const documentLikeSummary =
      await this.documentLikeSummaryRepository.findOne({
        where: {
          document: { id: documentId },
        },
      });

    if (!documentLikeSummary) {
      throw new NotFoundException('Document like summary not found');
    }

    return documentLikeSummary;
  }

  async getTotalLikes(documentId: number): Promise<number> {
    const totalLikes = await this.documentLikeSummaryRepository
      .createQueryBuilder('summary')
      .where('summary.document.id = :documentId', { documentId })
      .select('SUM(summary.count)', 'total')
      .getRawOne();

    return totalLikes?.total || 0;
  }

  async upsert(documentId: number): Promise<UpsertDocumentLikeDto> {
    let existingSummary = await this.documentLikeSummaryRepository.findOne({
      where: {
        document: { id: documentId },
        organization: { id: 1 },
        year: new Date().getFullYear(),
        month: new Date().getMonth() + 1,
      },
    });

    if (existingSummary) {
      existingSummary.count = existingSummary.count + 1;
    } else {
      existingSummary = this.documentLikeSummaryRepository.create({
        document: { id: documentId },
        organization: { id: 1 },
        year: new Date().getFullYear(),
        month: new Date().getMonth() + 1,
        count: 1,
      });
    }

    await this.documentLikeSummaryRepository.save(existingSummary);

    // Get total likes for this document across all months/years
    const totalLikes = await this.getTotalLikes(documentId);

    return {
      count: totalLikes,
    };
  }
}
