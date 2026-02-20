import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { EnumDto } from '../../../common/dto/enum.dto';
import { AssignmentClassification } from '../../entities/assignment-classification.entity';
import { PageDto } from '../../../common/dto/page.dto';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { plainToInstance } from 'class-transformer';
import { AssignmentClassificationDto } from '../../dto/assignment/assignment-classification.dto';

@Injectable()
export class AssignmentClassificationService {
  constructor(
    @InjectRepository(AssignmentClassification)
    private readonly assignmentClassificationRepository: Repository<AssignmentClassification>,
  ) {}

  async findAll(): Promise<EnumDto[]> {
    const data = await this.assignmentClassificationRepository.find({});

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.code,
      display:
        item.assignmentType.charAt(0) +
        item.assignmentType.slice(1).toLowerCase().replace(/_/g, ' '),
    }));
  }

  async findAllForFilters(
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<AssignmentClassificationDto>> {
    const queryBuilder =
      this.assignmentClassificationRepository.createQueryBuilder(
        'assignmentClassification',
      );

    if (pageOptionsDto.search) {
      queryBuilder.where(
        'assignmentClassification.assignmentType ILIKE :search',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    queryBuilder
      .orderBy('assignmentClassification.assignmentType', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      AssignmentClassificationDto,
      plainToInstance(AssignmentClassificationDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
