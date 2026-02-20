import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PageMetaDto } from '../../common/dto/page-meta.dto';
import { PageOptionsDto } from '../../common/dto/page-options.dto';
import { PageDto } from '../../common/dto/page.dto';
import { OrganizationCategory } from '../entities/organization-category.entity';
import { OrganizationCategoryDto } from '../dto/organization-category/organization-category.dto';
import { LanguageContext } from '../../languages/services/language-context.service';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class OrganizationCategoryService {
  constructor(
    @InjectRepository(OrganizationCategory)
    private readonly organizationCategoryRepository: Repository<OrganizationCategory>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<OrganizationCategoryDto>> {
    const queryBuilder = this.organizationCategoryRepository.createQueryBuilder(
      'organizationCategory',
    );

    queryBuilder
      .orderBy(
        'organizationCategory.organizationCategoryName',
        pageOptionsDto.order,
      )
      .where('organizationCategory.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      OrganizationCategoryDto,
      plainToInstance(OrganizationCategoryDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
