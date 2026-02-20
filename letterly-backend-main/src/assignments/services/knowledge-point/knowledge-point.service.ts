import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { EnumDto } from '../../../common/dto/enum.dto';
import { KnowledgePoint } from '../../entities/knowledge-point.entity';
import { KnowledgePointDto } from '../../dto/knowledge-point/knowledge-point.dto';
import { plainToInstance } from 'class-transformer';
import { KnowledgePointGroupedDto } from '../../dto/knowledge-point/knowledge-point-grouped.dto';
import { KnowledgePointOwner } from '../../entities/knowledge-point-owner.entity';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { toSnakeCase } from '../../../helpers/string';
import { KnowledgePointClassificationService } from './knowledge-point-classification.service';
import { CreateKnowledgePointDto } from '../../dto/knowledge-point/create-knowledge-point.dto';
import { KnowledgePointClassification } from '../../entities/knowledge-point-classification.entity';
import { Organization } from '../../../organizations/entities/organization.entity';
import { Language } from '../../../languages/entities/language.entity';
import { PageDto } from '../../../common/dto/page.dto';
import { FetchKnowledgePointDto } from '../../dto/knowledge-point/fetch-knowledge-point.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { UpdateKnowledgePointDto } from '../../dto/knowledge-point/update-knowledge-point.dto';
import { PageFetchWithSearchNoDefaultsDto } from '../../../common/dto/page-fetch-with-search-no-defaults.dto';

@Injectable()
export class KnowledgePointService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(KnowledgePoint)
    private readonly knowledgePointRepository: Repository<KnowledgePoint>,
    @InjectRepository(KnowledgePointOwner)
    private readonly knowledgePointOwnerRepository: Repository<KnowledgePointOwner>,
    private readonly knowledgePointClassificationService: KnowledgePointClassificationService,
  ) {}

  // Get all knowledge points for a language used in filters, etc.
  async findAll(): Promise<EnumDto[]> {
    const data = await this.knowledgePointRepository.find({
      where: { language: { id: this.languageContext.getID() } },
    });

    return data.map((item) => ({
      id: item.id,
      code: item.code,
      name: item.code,
      display: item.knowledgePointName,
    }));
  }

  // Get all knowledge points for an organization grouped by classification
  async getAllOrganizationKnowledgePoints(
    organization: OrganizationDto,
    pageOptionsDto?: PageFetchWithSearchNoDefaultsDto,
  ): Promise<KnowledgePointGroupedDto[] | PageDto<KnowledgePointGroupedDto>> {
    const queryBuilder =
      this.knowledgePointRepository.createQueryBuilder('knowledgePoint');

    queryBuilder
      .leftJoinAndSelect(
        'knowledgePoint.knowledgePointClassification',
        'knowledgePointClassification',
      )
      .where('knowledgePoint.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .andWhere('knowledgePoint.organizationId = :org', {
        org: organization.id,
      });

    if (pageOptionsDto?.search) {
      queryBuilder.andWhere('knowledgePoint.knowledgePointName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    if (pageOptionsDto?.page !== undefined) {
      queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);
    }

    const itemCount = await queryBuilder.getCount();
    const knowledgePoints = await queryBuilder.getMany();

    const knowledgePointsGroups: KnowledgePointGroupedDto[] =
      knowledgePoints.reduce((acc, point) => {
        const classification = acc.find(
          (c) => c.id === point.knowledgePointClassification.id,
        );

        // If the classification does not exist, create a new one
        if (!classification) {
          acc.push({
            id: point.knowledgePointClassification.id,
            code: point.knowledgePointClassification.code,
            knowledgePointClassificationName:
              point.knowledgePointClassification
                .knowledgePointClassificationName,
            order: point.knowledgePointClassification.order,
            knowledgePoints: [
              plainToInstance(
                KnowledgePointDto,
                {
                  id: point.id,
                  code: point.code,
                  knowledgePointName: point.knowledgePointName,
                },
                { excludeExtraneousValues: true },
              ),
            ],
          });
        } else {
          // Add the knowledge point to the classification
          classification.knowledgePoints.push(
            plainToInstance(
              KnowledgePointDto,
              {
                id: point.id,
                code: point.code,
                knowledgePointName: point.knowledgePointName,
              },
              { excludeExtraneousValues: true },
            ),
          );
        }

        return acc;
      }, [] as KnowledgePointGroupedDto[]);

    if (pageOptionsDto?.page !== undefined) {
      return new PageDto(
        KnowledgePointGroupedDto,
        knowledgePointsGroups,
        new PageMetaDto({ itemCount, pageOptionsDto }),
      );
    }

    return plainToInstance(KnowledgePointGroupedDto, knowledgePointsGroups, {
      excludeExtraneousValues: true,
    });
  }

  // Get knowledge points by assignment, class topic, class, or organization used in assignments, submissions, etc.
  // This is used to get the knowledge points assigned to an assignment, lesson, class, or organization.
  async getKnowledgePoints(
    assignmentId: number,
    classTopicId: number,
    classId: number,
    organizationId: number,
  ): Promise<KnowledgePointGroupedDto[]> {
    const knowledgePointsQueryBuilder = this.knowledgePointOwnerRepository
      .createQueryBuilder('knowledgePointOwner')
      .select([
        'knowledgePoint.id as id',
        'knowledgePoint.code as code',
        'knowledgePoint.knowledgePointName as knowledgePointName',
        'knowledgePoint.knowledgePointClassificationId as knowledgePointClassificationId',
        'knowledgePointClassification.code as knowledgePointClassificationCode',
        'knowledgePointClassification.knowledgePointClassificationName as knowledgePointClassificationName',
      ])
      .innerJoin('knowledgePointOwner.knowledgePoint', 'knowledgePoint')
      .innerJoin(
        'knowledgePoint.knowledgePointClassification',
        'knowledgePointClassification',
      )
      .orderBy('knowledgePointClassification.order', 'ASC')
      .addOrderBy('knowledgePointOwner.order', 'ASC');

    if (assignmentId) {
      knowledgePointsQueryBuilder.where(
        'knowledgePointOwner.assignmentId = :assignmentId',
        {
          assignmentId,
        },
      );
    } else if (classTopicId) {
      knowledgePointsQueryBuilder.where(
        'knowledgePointOwner.classTopicId = :classTopicId',
        {
          classTopicId,
        },
      );
    } else if (classId) {
      knowledgePointsQueryBuilder.where(
        'knowledgePointOwner.classId = :classId',
        { classId },
      );
    } else if (organizationId) {
      knowledgePointsQueryBuilder.where(
        'knowledgePointOwner.organizationId = :organizationId',
        { organizationId },
      );
    }

    const knowledgePointsRaw = await knowledgePointsQueryBuilder.getRawMany();
    if (knowledgePointsRaw.length === 0 && assignmentId) {
      return this.getKnowledgePoints(
        undefined,
        classTopicId,
        classId,
        organizationId,
      );
    } else if (knowledgePointsRaw.length === 0 && classTopicId) {
      return this.getKnowledgePoints(
        undefined,
        undefined,
        classId,
        organizationId,
      );
    } else if (knowledgePointsRaw.length === 0 && classId) {
      return this.getKnowledgePoints(
        undefined,
        undefined,
        undefined,
        organizationId,
      );
    }

    const knowledgePointsGroups: KnowledgePointGroupedDto[] =
      knowledgePointsRaw.reduce((acc, point) => {
        const classification = acc.find(
          (c) => c.id === point.knowledgepointclassificationid,
        );

        // If the classification does not exist, create a new one
        if (!classification) {
          acc.push({
            id: point.knowledgepointclassificationid,
            code: point.knowledgepointclassificationcode,
            knowledgePointClassificationName:
              point.knowledgepointclassificationname,
            knowledgePoints: [this.createKnowledgePointDto(point)],
          });
        } else {
          // Add the knowledge point to the classification
          classification.knowledgePoints.push(
            this.createKnowledgePointDto(point),
          );
        }

        return acc;
      }, [] as KnowledgePointGroupedDto[]);

    return plainToInstance(KnowledgePointGroupedDto, knowledgePointsGroups, {
      excludeExtraneousValues: true,
    });
  }

  async prepareKnowledgePointsForAI(
    knowledgePoints: KnowledgePointGroupedDto[],
  ): Promise<{ KPS: string; KPS_COUNT: number }> {
    let KPS = '';
    let KPS_COUNT = 0;

    for (const knowledgePointGroup of knowledgePoints) {
      for (const knowledgePoints of knowledgePointGroup.knowledgePoints) {
        KPS += `(ID: ${knowledgePoints.id}) ${knowledgePointGroup.knowledgePointClassificationName} - ${knowledgePoints.knowledgePointName}\n`;
        KPS_COUNT++;
      }
    }

    return { KPS, KPS_COUNT: KPS_COUNT - 1 };
  }

  private createKnowledgePointDto(point: any): KnowledgePointDto {
    return plainToInstance(
      KnowledgePointDto,
      {
        id: point.id,
        code: point.code,
        knowledgePointName: point.knowledgepointname,
      },
      { excludeExtraneousValues: true },
    );
  }

  // ADMIN AREA
  async findOne(
    organization: OrganizationDto,
    id: number,
  ): Promise<KnowledgePointDto> {
    const knowledgePoint = await this.knowledgePointRepository.findOne({
      where: { organization: { id: organization.id }, id },
      relations: ['knowledgePointClassification'],
    });

    return plainToInstance(KnowledgePointDto, knowledgePoint, {
      excludeExtraneousValues: true,
    });
  }

  async adminFindAll(
    organization: OrganizationDto,
    pageOptionsDto: FetchKnowledgePointDto,
  ): Promise<PageDto<any>> {
    const queryBuilder =
      this.knowledgePointRepository.createQueryBuilder('knowledgePoint');

    queryBuilder
      .where('knowledgePoint.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .andWhere('knowledgePoint.organizationId = :org', {
        org: organization.id,
      });

    queryBuilder.innerJoinAndSelect(
      'knowledgePoint.knowledgePointClassification',
      'knowledgePointClassification',
    );

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('knowledgePoint.knowledgePointName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    if (pageOptionsDto.knowledgePointClassificationId) {
      queryBuilder.andWhere(
        'knowledgePoint.knowledgePointClassificationId IN (:...knowledgePointClassificationIds)',
        {
          knowledgePointClassificationIds:
            pageOptionsDto.knowledgePointClassificationId,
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
      KnowledgePointDto,
      plainToInstance(KnowledgePointDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async create(
    organization: OrganizationDto,
    createKnowledgePoint: CreateKnowledgePointDto,
  ) {
    const knowledgePoint = this.knowledgePointRepository.create({
      code: toSnakeCase(createKnowledgePoint.knowledgePointName),
      knowledgePointName: createKnowledgePoint.knowledgePointName,
      organization: { id: organization.id } as Organization,
      language: { id: this.languageContext.getID() } as Language,
      knowledgePointClassification: {
        id: createKnowledgePoint.knowledgePointClassificationId,
      } as KnowledgePointClassification,
    });

    const knowledgePointSaved =
      await this.knowledgePointRepository.save(knowledgePoint);

    return plainToInstance(KnowledgePointDto, knowledgePointSaved, {
      excludeExtraneousValues: true,
    });
  }

  async update(
    id: number,
    organization: OrganizationDto,
    updateKnowledgePoint: UpdateKnowledgePointDto,
  ): Promise<KnowledgePointDto> {
    const knowledgePoint = await this.findOne(organization, id);

    if (!knowledgePoint) {
      throw new NotFoundException('Knowledge point not found');
    }

    if (updateKnowledgePoint.knowledgePointName) {
      knowledgePoint.knowledgePointName =
        updateKnowledgePoint.knowledgePointName;
    }

    if (updateKnowledgePoint.knowledgePointClassificationId) {
      knowledgePoint.knowledgePointClassification = {
        id: updateKnowledgePoint.knowledgePointClassificationId,
      } as KnowledgePointClassification;
    }

    if (updateKnowledgePoint.order) {
      knowledgePoint.order = updateKnowledgePoint.order;
    }

    const knowledgePointSaved =
      await this.knowledgePointRepository.save(knowledgePoint);

    return plainToInstance(KnowledgePointDto, knowledgePointSaved, {
      excludeExtraneousValues: true,
    });
  }

  async remove(id: number) {
    const queryRunner =
      this.knowledgePointRepository.manager.connection.createQueryRunner(
        'master',
      );

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const data = await queryRunner.manager.softDelete(KnowledgePoint, id);

      await queryRunner.manager.softDelete(KnowledgePointOwner, {
        knowledgePoint: { id },
      });

      if (data.affected === 0) {
        throw new NotFoundException('Knowledge point not found');
      }

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Get knowledge points by specific IDs - useful for resolving comment references
   */
  async getKnowledgePointsByIds(
    knowledgePointIds: number[],
  ): Promise<KnowledgePointDto[]> {
    if (!knowledgePointIds || knowledgePointIds.length === 0) {
      return [];
    }

    try {
      const knowledgePoints = await this.knowledgePointRepository
        .createQueryBuilder('knowledgePoint')
        .leftJoinAndSelect(
          'knowledgePoint.knowledgePointClassification',
          'knowledgePointClassification',
        )
        .where('knowledgePoint.id IN (:...ids)', { ids: knowledgePointIds })
        .getMany();

      return plainToInstance(KnowledgePointDto, knowledgePoints, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      console.error('Error fetching knowledge points by IDs:', error);
      return [];
    }
  }
}
