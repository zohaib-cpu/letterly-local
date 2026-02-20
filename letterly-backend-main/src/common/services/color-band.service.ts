import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ColorBand } from '../entities/color-band.entity';
import { ColorBandDto } from '../dto/color-band.dto';
import { PageDto } from '../dto/page.dto';
import { PageMetaDto } from '../dto/page-meta.dto';
import { PageOptionsDto } from '../dto/page-options.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ColorBandService {
  constructor(
    @InjectRepository(ColorBand)
    private colorBandRepository: Repository<ColorBand>,
  ) {}

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<ColorBandDto>> {
    const queryBuilder =
      this.colorBandRepository.createQueryBuilder('colorBand');

    queryBuilder
      .orderBy('colorBand.textColor', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const entities = await queryBuilder.getMany();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      ColorBandDto,
      plainToInstance(ColorBandDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
