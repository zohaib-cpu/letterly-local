import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PageMetaDto } from '../dto/page-meta.dto';
import { PageDto } from '../dto/page.dto';
import { PostalCode } from '../entities/postal-code.entity';
import { PageFetchWithSearchDto } from '../dto/page-fetch-with-search.dto';
import { plainToInstance } from 'class-transformer';
import { PostalCodeDto } from '../dto/postal-code.dto';

@Injectable()
export class PostalCodeService {
  constructor(
    @InjectRepository(PostalCode)
    private postalCodeRepository: Repository<PostalCode>,
  ) {}

  async findAll(
    country: number = 0,
    stateProvince: number = 0,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<PostalCodeDto>> {
    const queryBuilder =
      this.postalCodeRepository.createQueryBuilder('postalCode');

    queryBuilder
      .leftJoinAndSelect('postalCode.stateProvince', 'stateProvince')
      .innerJoinAndSelect('stateProvince.country', 'country')
      .where('stateProvince.id = :stateProvince', { stateProvince })
      .andWhere('stateProvince.country = :country', { country })
      .orderBy('postalCode.postalCode', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('postalCode.postalCode ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      PostalCodeDto,
      plainToInstance(PostalCodeDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
