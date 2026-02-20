import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocumentTagFieldType } from '../../entities/document-tag-field-type.entity';
import { DocumentTagFieldTypeDto } from '../../dto/document-tag-field-type/document-tag-field-type.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class DocumentTagFieldTypeService {
  constructor(
    @InjectRepository(DocumentTagFieldType)
    private readonly documentTagFieldTypeRepository: Repository<DocumentTagFieldType>,
  ) {}

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTagFieldTypeDto>> {
    const queryBuilder = this.documentTagFieldTypeRepository.createQueryBuilder(
      'documentTagFieldType',
    );

    queryBuilder
      .orderBy('documentTagFieldType.code', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      DocumentTagFieldTypeDto,
      plainToInstance(DocumentTagFieldTypeDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
