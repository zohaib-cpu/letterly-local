import { Injectable, NotFoundException } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { EnumDto } from '../../../common/dto/enum.dto';
import { KnowledgePointClassification } from '../../entities/knowledge-point-classification.entity';
import { KnowledgePointClassificationDto } from '../../dto/knowledge-point/knowledge-point-classification.dto';
import { plainToInstance } from 'class-transformer';
import { Language } from '../../../languages/entities/language.entity';
import { toSnakeCase } from '../../../helpers/string';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { CreateKnowledgePointClassificationDto } from '../../dto/knowledge-point/create-knowledge-point-classification.dto';
import { UpdateKnowledgePointClassificationDto } from '../../dto/knowledge-point/update-knowledge-point-classification.dto';
import { KnowledgePoint } from '../../entities/knowledge-point.entity';
import { KnowledgePointOwner } from '../../entities/knowledge-point-owner.entity';
@Injectable()
export class KnowledgePointClassificationService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(KnowledgePointClassification)
    private readonly knowledgePointClassificationRepository: Repository<KnowledgePointClassification>,
  ) {}

  async findAll(): Promise<EnumDto[]> {
    const data = await this.knowledgePointClassificationRepository.find({
      where: { language: { id: this.languageContext.getID() } },
      order: {
        order: 'ASC',
      },
    });

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.code,
      display: item.knowledgePointClassificationName,
    }));
  }

  async findOne(id: number) {
    const data = await this.knowledgePointClassificationRepository.findOne({
      where: { id, language: { id: this.languageContext.getID() } },
    });

    return plainToInstance(KnowledgePointClassificationDto, data, {
      excludeExtraneousValues: true,
    });
  }

  async findOneByName(name: string) {
    const data = await this.knowledgePointClassificationRepository.findOne({
      where: { knowledgePointClassificationName: name },
    });

    return plainToInstance(KnowledgePointClassificationDto, data, {
      excludeExtraneousValues: true,
    });
  }

  async findOneOrCreate(
    name: string,
    order?: number,
  ): Promise<KnowledgePointClassificationDto> {
    const knowledgePointClassification = await this.findOneByName(name);

    if (knowledgePointClassification) {
      return knowledgePointClassification;
    }

    const newKnowledgePointClassification = new KnowledgePointClassification();

    newKnowledgePointClassification.knowledgePointClassificationName = name;
    newKnowledgePointClassification.order = order || 0;
    newKnowledgePointClassification.code = toSnakeCase(name);
    newKnowledgePointClassification.language = {
      id: this.languageContext.getID(),
    } as Language;

    return plainToInstance(
      KnowledgePointClassificationDto,
      await this.knowledgePointClassificationRepository.save(
        newKnowledgePointClassification,
      ),
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async adminFindAllClassifications(
    organization: OrganizationDto,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<KnowledgePointClassificationDto>> {
    const queryBuilder =
      this.knowledgePointClassificationRepository.createQueryBuilder(
        'knowledgePointClassification',
      );

    queryBuilder.where('knowledgePointClassification.languageId = :lang', {
      lang: this.languageContext.getID(),
    });

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        'knowledgePointClassification.knowledgePointClassificationName ILIKE :search',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    queryBuilder
      .orderBy('knowledgePointClassification.order', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      KnowledgePointClassificationDto,
      plainToInstance(KnowledgePointClassificationDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async create(
    organization: OrganizationDto,
    createKnowledgePointClassificationDto: CreateKnowledgePointClassificationDto,
  ): Promise<KnowledgePointClassificationDto> {
    const knowledgePointClassification =
      this.knowledgePointClassificationRepository.create({
        code: toSnakeCase(
          createKnowledgePointClassificationDto.knowledgePointClassificationName,
        ),
        knowledgePointClassificationName:
          createKnowledgePointClassificationDto.knowledgePointClassificationName,
        order: createKnowledgePointClassificationDto.order,
        language: {
          id:
            createKnowledgePointClassificationDto.languageId ||
            this.languageContext.getID(),
        },
      });

    await this.knowledgePointClassificationRepository.save(
      knowledgePointClassification,
    );

    return plainToInstance(
      KnowledgePointClassificationDto,
      knowledgePointClassification,
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async update(
    id: number,
    updateKnowledgePointClassificationDto: UpdateKnowledgePointClassificationDto,
  ): Promise<KnowledgePointClassificationDto> {
    const knowledgePointClassification = await this.findOne(id);

    if (!knowledgePointClassification) {
      throw new NotFoundException(
        `Knowledge point classification with ID "${id}" not found`,
      );
    }

    if (
      updateKnowledgePointClassificationDto.knowledgePointClassificationName
    ) {
      knowledgePointClassification.knowledgePointClassificationName =
        updateKnowledgePointClassificationDto.knowledgePointClassificationName;
    }

    if (updateKnowledgePointClassificationDto.order) {
      knowledgePointClassification.order =
        updateKnowledgePointClassificationDto.order;
    }

    await this.knowledgePointClassificationRepository.save(
      knowledgePointClassification,
    );

    return plainToInstance(
      KnowledgePointClassificationDto,
      knowledgePointClassification,
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async remove(id: number) {
    const queryRunner =
      this.knowledgePointClassificationRepository.manager.connection.createQueryRunner(
        'master',
      );

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const data = await queryRunner.manager.find(
        KnowledgePointClassification,
        {
          where: { id },
        },
      );

      if (data.length === 0) {
        throw new NotFoundException('Knowledge point classification not found');
      }

      const knowledgePointsToRemove = await queryRunner.manager.find(
        KnowledgePoint,
        {
          where: { knowledgePointClassification: { id: id } },
        },
      );

      if (knowledgePointsToRemove.length > 0) {
        const knowledgePointIds = knowledgePointsToRemove.map(
          (item) => item.id,
        );

        await queryRunner.manager.softDelete(KnowledgePointOwner, {
          knowledgePoint: { id: In(knowledgePointIds) },
        });

        await queryRunner.manager.softDelete(KnowledgePoint, {
          id: In(knowledgePointIds),
        });

        await queryRunner.manager.softDelete(KnowledgePointClassification, id);
      }

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
