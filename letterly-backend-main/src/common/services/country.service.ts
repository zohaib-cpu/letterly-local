import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { Country } from '../entities/country.entity';
import { CountryDto } from '../dto/country.dto';
import { PageDto } from '../dto/page.dto';
import { PageMetaDto } from '../dto/page-meta.dto';
import { LanguageContext } from '../../languages/services/language-context.service';
import { PageFetchWithSearchDto } from '../dto/page-fetch-with-search.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class CountryService {
  constructor(
    @InjectRepository(Country)
    private readonly countryRepository: Repository<Country>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findAll(
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<CountryDto>> {
    const queryBuilder = this.countryRepository.createQueryBuilder('country');
    queryBuilder
      .orderBy('country.countryName', pageOptionsDto.order)
      .andWhere('country.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        new Brackets((qb) => {
          qb.orWhere('country.countryName ILIKE :search', {
            search: `%${pageOptionsDto.search}%`,
          });
          qb.orWhere('country.countryCode ILIKE :search', {
            search: `%${pageOptionsDto.search}%`,
          });
          qb.orWhere('country.code ILIKE :search', {
            search: `%${pageOptionsDto.search}%`,
          });
        }),
      );
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();
    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      CountryDto,
      plainToInstance(CountryDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
