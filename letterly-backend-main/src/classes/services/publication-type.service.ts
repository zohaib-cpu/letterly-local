import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PublicationType } from '../entities/publication-type.entity';
import { PublicationTypeDto } from '../dto/publication-type.dto';
import { PageOptionsDto } from '../../common/dto/page-options.dto';
import { PageDto } from '../../common/dto/page.dto';
import { PageMetaDto } from '../../common/dto/page-meta.dto';
import { LanguageContext } from '../../languages/services/language-context.service';

@Injectable()
export class PublicationTypeService {
  constructor(
    @InjectRepository(PublicationType)
    private readonly publicationTypeRepository: Repository<PublicationType>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<PublicationTypeDto>> {
    const queryBuilder =
      this.publicationTypeRepository.createQueryBuilder('publication_type');

    queryBuilder
      .orderBy('publication_type.publicationType', pageOptionsDto.order)
      .where('publication_type.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(PublicationTypeDto, entities, pageMetaDto);
  }
}
