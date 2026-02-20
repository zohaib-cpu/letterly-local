import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocumentLinkStatusType } from '../../entities/document-link-status-type.entity';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { DocumentLinkStatusTypeDto } from '../../dto/document-link-status-type/document-link-status-type.dto';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class DocumentLinkStatusTypeService {
  constructor(
    @InjectRepository(DocumentLinkStatusType)
    private readonly documentLinkStatusTypeRepository: Repository<DocumentLinkStatusType>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentLinkStatusTypeDto>> {
    const queryBuilder =
      this.documentLinkStatusTypeRepository.createQueryBuilder(
        'documentLinkStatusType',
      );

    queryBuilder
      .orderBy('documentLinkStatusType.code', pageOptionsDto.order)
      .where('documentLinkStatusType.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      DocumentLinkStatusTypeDto,
      plainToInstance(DocumentLinkStatusTypeDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
