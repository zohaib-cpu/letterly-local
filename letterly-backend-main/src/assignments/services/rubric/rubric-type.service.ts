import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { RubricType } from '../../entities/rubric-type.entity';
import { plainToInstance } from 'class-transformer';
import { PageDto } from '../../../common/dto/page.dto';
import { CreateRubricTypeDto } from '../../dto/rubric/create-rubric-type.dto';
import { UpdateRubricTypeDto } from '../../dto/rubric/update-rubric-type.dto';
import { FetchRubricTypesDto } from '../../dto/rubric/fetch-rubric-types.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { NotFoundException } from '@nestjs/common';
import { Language } from '../../../languages/entities/language.entity';
import { RubricName } from '../../entities/rubric-name.entity';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { RubricTypeDto } from '../../dto/rubric/rubric-type.dto';
import { RubricNameService } from './rubric-name.service';
import { StatisticRubric } from '../../../statistics/entities/statistic-rubric.entity';

@Injectable()
export class RubricTypeService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(RubricType)
    private readonly rubricTypeRepository: Repository<RubricType>,
    @InjectRepository(StatisticRubric)
    private readonly statisticRubricRepository: Repository<StatisticRubric>,
    private readonly rubricNameService: RubricNameService,
  ) {}

  async create(
    organization: OrganizationDto,
    createRubricTypeDto: CreateRubricTypeDto,
  ): Promise<RubricTypeDto> {
    // Check if the rubric name exists in the organization
    const rubricName = await this.rubricNameService.findOne(
      organization,
      createRubricTypeDto.rubricNameId,
    );

    if (!rubricName) {
      throw new NotFoundException(
        `Rubric name with ID "${createRubricTypeDto.rubricNameId}" not found`,
      );
    }

    const rubricType = this.rubricTypeRepository.create({
      ...createRubricTypeDto,
      rubricName,
      organization: {
        id: organization.id,
      },
      language: {
        id: createRubricTypeDto.languageId || this.languageContext.getID(),
      },
    });

    await this.rubricTypeRepository.save(rubricType);

    return plainToInstance(RubricTypeDto, rubricType, {
      excludeExtraneousValues: true,
    });
  }

  async findOne(
    organization: OrganizationDto,
    id: number,
  ): Promise<RubricTypeDto> {
    const rubricType = await this.rubricTypeRepository.findOne({
      where: {
        id,
        language: { id: this.languageContext.getID() },
        organization: { id: organization.id },
      },
      relations: {
        rubricName: true,
      },
    });

    if (!rubricType) {
      throw new NotFoundException(`Rubric type with ID "${id}" not found`);
    }

    return plainToInstance(RubricTypeDto, rubricType, {
      excludeExtraneousValues: true,
    });
  }

  async update(
    organization: OrganizationDto,
    id: number,
    updateRubricTypeDto: UpdateRubricTypeDto,
  ): Promise<RubricTypeDto> {
    const rubricTypeEntity = await this.rubricTypeRepository.findOne({
      where: {
        id,
        language: { id: this.languageContext.getID() },
        organization: { id: organization.id },
      },
    });

    if (!rubricTypeEntity) {
      throw new NotFoundException(`Rubric type with ID "${id}" not found`);
    }

    if (updateRubricTypeDto.rubricNameId) {
      rubricTypeEntity.rubricName = {
        id: updateRubricTypeDto.rubricNameId,
      } as RubricName;
    }

    if (updateRubricTypeDto.code) {
      rubricTypeEntity.code = updateRubricTypeDto.code;
    }

    if (updateRubricTypeDto.maxGrade) {
      rubricTypeEntity.maxGrade = updateRubricTypeDto.maxGrade;
    }

    if (updateRubricTypeDto.totalGrade) {
      rubricTypeEntity.totalGrade = updateRubricTypeDto.totalGrade;
    }

    if (updateRubricTypeDto.rubricType) {
      rubricTypeEntity.rubricType = updateRubricTypeDto.rubricType;
    }

    if (updateRubricTypeDto.order) {
      rubricTypeEntity.order = updateRubricTypeDto.order;
    }

    if (updateRubricTypeDto.languageId) {
      rubricTypeEntity.language = {
        id: updateRubricTypeDto.languageId,
      } as Language;
    }

    await this.rubricTypeRepository.save(rubricTypeEntity);

    return plainToInstance(RubricTypeDto, rubricTypeEntity, {
      excludeExtraneousValues: true,
    });
  }

  async remove(organization: OrganizationDto, id: number): Promise<void> {
    // First check if the rubric type exists
    const rubricTypeEntity = await this.rubricTypeRepository.findOne({
      where: {
        id,
        organization: { id: organization.id },
      },
    });

    if (!rubricTypeEntity) {
      throw new NotFoundException(`Rubric type with ID "${id}" not found`);
    }

    // Remove all associated statistic-rubric entries
    await this.statisticRubricRepository.delete({
      rubricType: { id },
    });

    // Remove the rubric type
    await this.rubricTypeRepository.softDelete(id);
  }

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: FetchRubricTypesDto,
  ): Promise<PageDto<RubricTypeDto>> {
    const queryBuilder =
      this.rubricTypeRepository.createQueryBuilder('rubricType');
    queryBuilder
      .where('rubricType.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .andWhere('rubricType.organizationId = :org', {
        org: organization.id,
      });

    queryBuilder.leftJoinAndSelect('rubricType.rubricName', 'rubricName');

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('rubricType.rubricType ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    if (pageOptionsDto.rubricNameId) {
      queryBuilder.andWhere('rubricName.id IN (:...rubricNameIds)', {
        rubricNameIds: pageOptionsDto.rubricNameId,
      });
    }

    queryBuilder
      .orderBy('rubricType.order', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      RubricTypeDto,
      plainToInstance(RubricTypeDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllForFilters(): Promise<RubricTypeDto[]> {
    const rubricTypes = await this.rubricTypeRepository.find({
      where: { language: { id: this.languageContext.getID() } },
      relations: {
        rubricName: true,
      },
    });

    return plainToInstance(RubricTypeDto, rubricTypes, {
      excludeExtraneousValues: true,
    });
  }

  async findByRubricNameId(rubricNameId: number): Promise<RubricTypeDto[]> {
    const rubricTypes = await this.rubricTypeRepository.find({
      where: { rubricName: { id: rubricNameId } },
      order: {
        order: 'ASC',
      },
    });

    return plainToInstance(RubricTypeDto, rubricTypes, {
      excludeExtraneousValues: true,
    });
  }
}
