import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AttributeDataType } from '../../../user/entities/attribute-data-type.entity';
import { DocumentTagAttributeDataTypeDto } from '../../dto/document-tag-attribute-data-type/document-tag-attribute-data-type.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class DocumentTagAttributeDataTypeService {
  constructor(
    @InjectRepository(AttributeDataType)
    private readonly attributeDataTypeRepository: Repository<AttributeDataType>,
  ) {}

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTagAttributeDataTypeDto>> {
    const queryBuilder =
      this.attributeDataTypeRepository.createQueryBuilder('attributeDataType');

    queryBuilder
      .orderBy('attributeDataType.code', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      DocumentTagAttributeDataTypeDto,
      plainToInstance(DocumentTagAttributeDataTypeDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
