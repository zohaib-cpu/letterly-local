import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { TimeZoneDto } from '../dto/timezone.dto';
import { PageDto } from '../dto/page.dto';
import { PageMetaDto } from '../dto/page-meta.dto';
import { TimezoneFetchWithSearchDto } from '../dto/timezone-fetch-with-search';
import { plainToInstance } from 'class-transformer';
import { TimeZone } from '../entities/timezone.entity';

@Injectable()
export class TimezoneService {
  constructor(
    @InjectRepository(TimeZone)
    private readonly timezoneRepository: Repository<TimeZone>,
  ) {}

  async findAll(
    pageOptionsDto: TimezoneFetchWithSearchDto,
  ): Promise<PageDto<TimeZoneDto>> {
    const queryBuilder = this.timezoneRepository.createQueryBuilder('timezone');

    if (
      pageOptionsDto.defaultTimezones !== undefined &&
      pageOptionsDto.defaultTimezones !== null
    ) {
      queryBuilder.andWhere('timezone.defaultTZ = :defaultTZ', {
        defaultTZ: pageOptionsDto.defaultTimezones,
      });
    }

    queryBuilder
      .orderBy('timezone.timeZoneName', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        new Brackets((qb) => {
          qb.orWhere('timezone.timeZoneName ILIKE :search', {
            search: `%${pageOptionsDto.search}%`,
          });
          qb.orWhere('timezone.code ILIKE :search', {
            search: `%${pageOptionsDto.search}%`,
          });
        }),
      );
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();
    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      TimeZoneDto,
      plainToInstance(TimeZoneDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findByCode(code: string): Promise<TimeZone> {
    return this.timezoneRepository.findOne({
      where: { code },
    });
  }
}
