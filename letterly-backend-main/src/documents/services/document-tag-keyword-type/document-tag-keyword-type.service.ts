import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocumentTagKeywordType } from '../../entities/document-tag-keyword-type.entity';
import { DocumentTagKeywordTypeDto } from '../../dto/document-tag-keyword-type/document-tag-keyword-type.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class DocumentTagKeywordTypeService {
  constructor(
    @InjectRepository(DocumentTagKeywordType)
    private readonly documentTagKeywordTypeRepository: Repository<DocumentTagKeywordType>,
  ) {}

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTagKeywordTypeDto>> {
    const queryBuilder =
      this.documentTagKeywordTypeRepository.createQueryBuilder(
        'documentTagKeywordType',
      );

    queryBuilder
      .orderBy('documentTagKeywordType.code', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      DocumentTagKeywordTypeDto,
      plainToInstance(DocumentTagKeywordTypeDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
