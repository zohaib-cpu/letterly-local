import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { StateProvince } from '../entities/state-province.entity';
import { StateProvinceDto } from '../dto/state-province.dto';
import { PageDto } from '../dto/page.dto';
import { PageMetaDto } from '../dto/page-meta.dto';
import { PageFetchWithSearchDto } from '../dto/page-fetch-with-search.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class StateProvinceService {
  constructor(
    @InjectRepository(StateProvince)
    private stateProvinceRepository: Repository<StateProvince>,
  ) {}

  async findAll(
    country: number = 0,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<StateProvinceDto>> {
    const queryBuilder =
      this.stateProvinceRepository.createQueryBuilder('state_province');

    queryBuilder
      .innerJoinAndSelect('state_province.country', 'country')
      .where('country.id = :country', { country })
      .orderBy('state_province.stateName', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        new Brackets((qb) => {
          qb.orWhere('state_province.code ILIKE :search', {
            search: `%${pageOptionsDto.search}%`,
          });
          qb.orWhere('state_province.stateName ILIKE :search', {
            search: `%${pageOptionsDto.search}%`,
          });
        }),
      );
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      StateProvinceDto,
      plainToInstance(StateProvinceDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
