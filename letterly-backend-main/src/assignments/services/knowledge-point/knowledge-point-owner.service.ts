import { Injectable, NotFoundException } from '@nestjs/common';
import { IsNull, QueryRunner, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { KnowledgePoint } from '../../entities/knowledge-point.entity';
import { plainToInstance } from 'class-transformer';
import { KnowledgePointOwner } from '../../entities/knowledge-point-owner.entity';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { CreateKnowledgePointOwnerDto } from '../../dto/knowledge-point/create-knowledge-point-owner.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { FetchKnowledgePointOwnerDto } from '../../dto/knowledge-point/fetch-knowledge-point-owner.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import {
  KnowledgePointRelationDto,
  KnowledgePointOwnerType,
} from '../../dto/knowledge-point/knowledge-point-relation.dto';
import { CopyKnowledgePointOwnersDto } from '../../dto/knowledge-point/copy-knowledge-point-owners.dto';

@Injectable()
export class KnowledgePointOwnerService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(KnowledgePoint)
    private readonly knowledgePointRepository: Repository<KnowledgePoint>,
    @InjectRepository(KnowledgePointOwner)
    private readonly knowledgePointOwnerRepository: Repository<KnowledgePointOwner>,
  ) {}

  async findOne(
    organization: OrganizationDto,
    id: number,
  ): Promise<KnowledgePointRelationDto> {
    const knowledgePointOwner =
      await this.knowledgePointOwnerRepository.findOne({
        where: { id: id },
        relations: [
          'knowledgePoint',
          'assignment',
          'classTopic',
          'organization',
          'class',
        ],
      });

    if (!knowledgePointOwner) {
      throw new NotFoundException('Knowledge point owner not found');
    }

    const { ownerName, ownerType } = this.getOwnerDetails(knowledgePointOwner);
    const enrichedKnowledgePointOwner = {
      ...knowledgePointOwner,
      ownerName,
      ownerType,
    } as KnowledgePointRelationDto;

    return plainToInstance(
      KnowledgePointRelationDto,
      enrichedKnowledgePointOwner,
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async adminFindAll(
    organization: OrganizationDto,
    pageOptionsDto: FetchKnowledgePointOwnerDto,
  ): Promise<PageDto<KnowledgePointRelationDto>> {
    const queryBuilder = this.knowledgePointOwnerRepository.createQueryBuilder(
      'knowledgePointOwner',
    );

    queryBuilder
      .leftJoinAndSelect('knowledgePointOwner.knowledgePoint', 'knowledgePoint')
      .leftJoinAndSelect(
        'knowledgePoint.knowledgePointClassification',
        'knowledgePointClassification',
      )
      .leftJoinAndSelect('knowledgePointOwner.assignment', 'assignment')
      .leftJoinAndSelect('knowledgePointOwner.classTopic', 'classTopic')
      .leftJoinAndSelect('knowledgePointOwner.class', 'class')
      .leftJoinAndSelect('knowledgePointOwner.organization', 'organization');

    queryBuilder
      .where('knowledgePoint.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .andWhere('knowledgePoint.organizationId = :org', {
        org: organization.id,
      });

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

    if (pageOptionsDto.classId) {
      queryBuilder.andWhere('knowledgePointOwner.classId IN (:...classIds)', {
        classIds: pageOptionsDto.classId,
      });
    }

    if (pageOptionsDto.classTopicId) {
      queryBuilder.andWhere(
        'knowledgePointOwner.classTopicId IN (:...classTopicIds)',
        {
          classTopicIds: pageOptionsDto.classTopicId,
        },
      );
    }

    if (pageOptionsDto.assignmentId) {
      queryBuilder.andWhere(
        'knowledgePointOwner.assignmentId IN (:...assignmentIds)',
        {
          assignmentIds: pageOptionsDto.assignmentId,
        },
      );
    }

    if (pageOptionsDto.organizationId) {
      queryBuilder.andWhere(
        'knowledgePointOwner.organizationId IN (:...organizationIds)',
        {
          organizationIds: pageOptionsDto.organizationId,
        },
      );
    }

    queryBuilder
      .orderBy('knowledgePointClassification.order', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const knowledgePointRelations = entities.map((entity) => {
      const { ownerName, ownerType } = this.getOwnerDetails(entity);
      return {
        ...entity,
        ownerName,
        ownerType,
      } as KnowledgePointRelationDto;
    });

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      KnowledgePointRelationDto,
      plainToInstance(KnowledgePointRelationDto, knowledgePointRelations, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  private getOwnerDetails(knowledgePointOwner: KnowledgePointOwner) {
    if (knowledgePointOwner.assignment) {
      return {
        ownerName: knowledgePointOwner.assignment.assignmentName,
        ownerType: KnowledgePointOwnerType.Assignment,
      };
    }
    if (knowledgePointOwner.class) {
      return {
        ownerName: knowledgePointOwner.class.className,
        ownerType: KnowledgePointOwnerType.Class,
      };
    }
    if (knowledgePointOwner.classTopic) {
      return {
        ownerName: knowledgePointOwner.classTopic.title,
        ownerType: KnowledgePointOwnerType.Lesson,
      };
    }
    if (knowledgePointOwner.organization) {
      return {
        ownerName: knowledgePointOwner.organization.organizationName,
        ownerType: KnowledgePointOwnerType.Organization,
      };
    }
    return {
      ownerName: '',
      ownerType: null,
    };
  }

  private async createOwnerIfNotExists(
    queryRunner: any,
    existingKnowledgePoint: KnowledgePoint,
    ownerType: 'organization' | 'class' | 'classTopic' | 'assignment',
    ownerId: number,
    order?: number,
  ) {
    const exists = await queryRunner.manager.findOne(KnowledgePointOwner, {
      where: {
        knowledgePoint: { id: existingKnowledgePoint.id },
        [ownerType]: { id: ownerId },
      },
    });

    if (!exists) {
      const owner = new KnowledgePointOwner();
      owner.knowledgePoint = existingKnowledgePoint;
      owner[ownerType] = { id: ownerId } as any;
      if (order) {
        owner.order = order;
      }
      return owner;
    }
    return null;
  }

  async create(
    organization: OrganizationDto,
    createKnowledgePointOwner: CreateKnowledgePointOwnerDto,
  ) {
    const queryRunner =
      this.knowledgePointOwnerRepository.manager.connection.createQueryRunner(
        'master',
      );

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Find existing knowledge point
      const existingKnowledgePoint = await queryRunner.manager.findOne(
        KnowledgePoint,
        {
          where: { id: createKnowledgePointOwner.knowledgePointId },
        },
      );

      if (!existingKnowledgePoint) {
        throw new NotFoundException('Knowledge point not found');
      }

      // Create owners based on provided IDs
      const owners: KnowledgePointOwner[] = [];
      const ownerMappings = [
        {
          ids: createKnowledgePointOwner.organizationIds,
          type: 'organization',
        },
        { ids: createKnowledgePointOwner.classIds, type: 'class' },
        { ids: createKnowledgePointOwner.lessonIds, type: 'classTopic' },
        { ids: createKnowledgePointOwner.assignmentIds, type: 'assignment' },
      ] as const;

      for (const { ids, type } of ownerMappings) {
        if (ids?.length) {
          for (const id of ids) {
            const owner = await this.createOwnerIfNotExists(
              queryRunner,
              existingKnowledgePoint,
              type,
              id,
              createKnowledgePointOwner.order,
            );
            if (owner) {
              owners.push(owner);
            }
          }
        }
      }

      // If no owners were added, assign to the organization from context
      if (owners.length === 0) {
        const owner = await this.createOwnerIfNotExists(
          queryRunner,
          existingKnowledgePoint,
          'organization',
          organization.id,
          createKnowledgePointOwner.order,
        );
        if (owner) {
          owners.push(owner);
        }
      }

      if (owners.length > 0) {
        await queryRunner.manager.save(KnowledgePointOwner, owners);
      }

      await queryRunner.commitTransaction();
      return true;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async copy(
    organization: OrganizationDto,
    copyKnowledgePointOwnersDto: CopyKnowledgePointOwnersDto,
  ) {
    const queryRunner =
      this.knowledgePointOwnerRepository.manager.connection.createQueryRunner(
        'master',
      );

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Find source knowledge point owners based on priority
      const queryBuilder = this.knowledgePointOwnerRepository
        .createQueryBuilder('knowledgePointOwner')
        .leftJoinAndSelect(
          'knowledgePointOwner.knowledgePoint',
          'knowledgePoint',
        )
        .where('knowledgePoint.organizationId = :organizationId', {
          organizationId: organization.id,
        });

      if (copyKnowledgePointOwnersDto.fromAssignmentId) {
        queryBuilder.andWhere(
          'knowledgePointOwner.assignmentId = :assignmentId',
          {
            assignmentId: copyKnowledgePointOwnersDto.fromAssignmentId,
          },
        );
      } else if (copyKnowledgePointOwnersDto.fromLessonId) {
        queryBuilder.andWhere('knowledgePointOwner.classTopicId = :lessonId', {
          lessonId: copyKnowledgePointOwnersDto.fromLessonId,
        });
      } else if (copyKnowledgePointOwnersDto.fromClassId) {
        queryBuilder.andWhere('knowledgePointOwner.classId = :classId', {
          classId: copyKnowledgePointOwnersDto.fromClassId,
        });
      } else {
        queryBuilder.andWhere(
          'knowledgePointOwner.organizationId = :organizationId',
          {
            organizationId: organization.id,
          },
        );
      }

      const sourceKnowledgePointOwners = await queryBuilder.getMany();

      if (sourceKnowledgePointOwners.length === 0) {
        return true; // No source knowledge points to copy
      }

      // Create new owners for each knowledge point
      const newOwners: KnowledgePointOwner[] = [];

      for (const sourceKpo of sourceKnowledgePointOwners) {
        const ownersForThisKnowledgePoint: KnowledgePointOwner[] = [];

        const ownerMappings = [
          {
            ids: copyKnowledgePointOwnersDto.organizationIds,
            type: 'organization',
          },
          { ids: copyKnowledgePointOwnersDto.classIds, type: 'class' },
          { ids: copyKnowledgePointOwnersDto.lessonIds, type: 'classTopic' },
          {
            ids: copyKnowledgePointOwnersDto.assignmentIds,
            type: 'assignment',
          },
        ] as const;

        for (const { ids, type } of ownerMappings) {
          if (ids?.length) {
            for (const id of ids) {
              const owner = await this.createOwnerIfNotExists(
                queryRunner,
                sourceKpo.knowledgePoint,
                type,
                id,
                sourceKpo.order,
              );
              if (owner) {
                ownersForThisKnowledgePoint.push(owner);
              }
            }
          }
        }

        // If no target owners were specified at all, assign to the organization from context
        if (ownersForThisKnowledgePoint.length === 0) {
          const owner = await this.createOwnerIfNotExists(
            queryRunner,
            sourceKpo.knowledgePoint,
            'organization',
            organization.id,
            sourceKpo.order,
          );
          if (owner) {
            ownersForThisKnowledgePoint.push(owner);
          }
        }

        newOwners.push(...ownersForThisKnowledgePoint);
      }

      if (newOwners.length > 0) {
        await queryRunner.manager.save(KnowledgePointOwner, newOwners);
      }

      await queryRunner.commitTransaction();
      return true;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async remove(id: number) {
    const queryRunner =
      this.knowledgePointOwnerRepository.manager.connection.createQueryRunner(
        'master',
      );

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const data = await queryRunner.manager.softDelete(
        KnowledgePointOwner,
        id,
      );

      if (data.affected === 0) {
        throw new NotFoundException('Knowledge point owner not found');
      }

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async cloneKPOwners(
    organization: OrganizationDto,
    sourceAssignmentId: number,
    targetAssignmentId: number,
    queryRunner?: QueryRunner,
  ): Promise<KnowledgePointOwner[]> {
    const knowledgePointOwners = await this.knowledgePointOwnerRepository.find({
      where: {
        assignment: { id: sourceAssignmentId },
        class: IsNull(),
        classTopic: IsNull(),
        organization: IsNull(),
      },
      relations: ['knowledgePoint'],
    });

    if (knowledgePointOwners.length === 0) {
      return [];
    }

    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.knowledgePointOwnerRepository.manager.connection.createQueryRunner(
          'master',
        );

      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      const newKnowledgePointOwners = knowledgePointOwners.map(
        (knowledgePointOwner) => {
          const newKnowledgePointOwner = new KnowledgePointOwner();
          newKnowledgePointOwner.knowledgePoint =
            knowledgePointOwner.knowledgePoint;
          newKnowledgePointOwner.assignment = { id: targetAssignmentId } as any;
          newKnowledgePointOwner.organization = organization as any;
          return newKnowledgePointOwner;
        },
      );

      if (newKnowledgePointOwners.length > 0) {
        await queryRunner.manager.save(
          KnowledgePointOwner,
          newKnowledgePointOwners,
        );
      }

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return newKnowledgePointOwners;
    } catch (error) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw error;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }
}
