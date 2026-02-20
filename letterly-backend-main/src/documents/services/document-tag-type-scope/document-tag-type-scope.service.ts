import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DocumentTagTypeScope } from '../../entities/document-tag-type-scope.entity';
import { DocumentTagTypeScopeDto } from '../../dto/document-tag-type-scope/document-tag-type-scope.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class DocumentTagTypeScopeService {
  constructor(
    @InjectRepository(DocumentTagTypeScope)
    private readonly documentTagTypeScopeRepository: Repository<DocumentTagTypeScope>,
  ) {}

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentTagTypeScopeDto>> {
    const queryBuilder = this.documentTagTypeScopeRepository.createQueryBuilder(
      'documentTagTypeScope',
    );

    queryBuilder
      .orderBy('documentTagTypeScope.code', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      DocumentTagTypeScopeDto,
      plainToInstance(DocumentTagTypeScopeDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
