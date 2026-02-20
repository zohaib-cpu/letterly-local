import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { City } from '../entities/city.entity';
import { CityDto } from '../dto/city.dto';
import { PageMetaDto } from '../dto/page-meta.dto';
import { PageDto } from '../dto/page.dto';
import { PageFetchWithSearchDto } from '../dto/page-fetch-with-search.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class CityService {
  constructor(
    @InjectRepository(City)
    private cityRepository: Repository<City>,
  ) {}

  async findAll(
    country: number = 0,
    stateProvince: number = 0,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<CityDto>> {
    const queryBuilder = this.cityRepository.createQueryBuilder('city');

    queryBuilder
      .leftJoinAndSelect('city.stateProvince', 'stateProvince')
      .innerJoinAndSelect('stateProvince.country', 'country')
      .where('stateProvince.id = :stateProvince', { stateProvince })
      .andWhere('stateProvince.country = :country', { country })
      .orderBy('city.cityName', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        new Brackets((qb) => {
          qb.orWhere('city.code ILIKE :search', {
            search: `%${pageOptionsDto.search}%`,
          });
          qb.orWhere('city.cityName ILIKE :search', {
            search: `%${pageOptionsDto.search}%`,
          });
        }),
      );
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      CityDto,
      plainToInstance(CityDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
