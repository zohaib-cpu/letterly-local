import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { In, Repository } from 'typeorm';
import { ClassTopic } from '../../../classes/entities/class-topic.entity';
import { Classes } from '../../../classes/entities/classes.entity';
import { EnumDto } from '../../../common/dto/enum.dto';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { Language } from '../../../languages/entities/language.entity';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { Organization } from '../../../organizations/entities/organization.entity';
import { StatisticRubric } from '../../../statistics/entities/statistic-rubric.entity';
import { RUBRIC_NAME_OBJECT_TYPE } from '../../constants/rubric-name-object-type.constant';
import { CreateRubricNameDto } from '../../dto/rubric/create-rubric-name.dto';
import { RubricNameOwnerDto } from '../../dto/rubric/rubric-name-owners.dto';
import { RubricNameDto } from '../../dto/rubric/rubric-name.dto';
import { UpdateRubricNameDto } from '../../dto/rubric/update-rubric-name.dto';
import { Assignment } from '../../entities/assignment.entity';
import { RubricName } from '../../entities/rubric-name.entity';
import { RubricType } from '../../entities/rubric-type.entity';

@Injectable()
export class RubricNameService {
  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(RubricName)
    private readonly rubricNameRepository: Repository<RubricName>,
    @InjectRepository(StatisticRubric)
    private readonly statisticRubricRepository: Repository<StatisticRubric>,
  ) {}

  async create(
    organization: OrganizationDto,
    createRubricNameDto: CreateRubricNameDto,
  ): Promise<RubricNameDto> {
    const rubricName = this.rubricNameRepository.create({
      ...createRubricNameDto,
      organization: {
        id: organization.id,
      },
      language: {
        id: createRubricNameDto.languageId || this.languageContext.getID(),
      },
    });

    await this.rubricNameRepository.save(rubricName);

    return plainToInstance(RubricNameDto, rubricName, {
      excludeExtraneousValues: true,
    });
  }

  async findOne(
    organization: OrganizationDto,
    id: number,
  ): Promise<RubricNameDto> {
    const rubricName = await this.rubricNameRepository.findOne({
      where: {
        id,
        language: { id: this.languageContext.getID() },
        organization: { id: organization.id },
      },
    });

    if (!rubricName) {
      throw new NotFoundException(`Rubric name with ID "${id}" not found`);
    }

    return plainToInstance(RubricNameDto, rubricName, {
      excludeExtraneousValues: true,
    });
  }

  async update(
    organization: OrganizationDto,
    id: number,
    updateRubricNameDto: UpdateRubricNameDto,
  ): Promise<RubricNameDto> {
    const rubricNameEntity = await this.rubricNameRepository.findOne({
      where: {
        id,
        language: { id: this.languageContext.getID() },
        organization: { id: organization.id },
      },
    });

    if (!rubricNameEntity) {
      throw new NotFoundException(`Rubric name with ID "${id}" not found`);
    }

    if (updateRubricNameDto.rubricName) {
      rubricNameEntity.rubricName = updateRubricNameDto.rubricName;
    }

    if (updateRubricNameDto.order) {
      rubricNameEntity.order = updateRubricNameDto.order;
    }

    if (updateRubricNameDto.languageId) {
      rubricNameEntity.language = {
        id: updateRubricNameDto.languageId,
      } as Language;
    }

    await this.rubricNameRepository.save(rubricNameEntity);

    return plainToInstance(RubricNameDto, rubricNameEntity, {
      excludeExtraneousValues: true,
    });
  }

  async remove(organization: OrganizationDto, id: number): Promise<void> {
    const queryRunner =
      this.rubricNameRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const data = await queryRunner.manager.find(RubricName, {
        where: { id, organization: { id: organization.id } },
      });

      if (data.length === 0) {
        throw new NotFoundException('Rubric name not found');
      }

      const rubricTypesToRemove = await queryRunner.manager.find(RubricType, {
        where: { rubricName: { id: id } },
      });

      if (rubricTypesToRemove.length > 0) {
        const rubricTypeIds = rubricTypesToRemove.map((item) => item.id);

        // Remove all associated statistic-rubric entries
        await queryRunner.manager.delete(StatisticRubric, {
          rubricType: { id: In(rubricTypeIds) },
        });

        await queryRunner.manager.softDelete(RubricType, {
          id: In(rubricTypeIds),
        });
      }

      await queryRunner.manager.softDelete(RubricName, id);

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<RubricNameDto>> {
    // Step 1: Get rubric names with pagination (no joins - fast!)
    const queryBuilder =
      this.rubricNameRepository.createQueryBuilder('rubricName');

    queryBuilder.where('rubricName.languageId = :lang', {
      lang: this.languageContext.getID(),
    });

    queryBuilder.andWhere('rubricName.organizationId = :org', {
      org: organization.id,
    });

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('rubricName.rubricName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    queryBuilder
      .orderBy('rubricName.order', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    // Get count and entities separately for better performance
    const itemCount = await queryBuilder.getCount();
    const entities = await queryBuilder.getMany();

    // If no entities, return early
    if (entities.length === 0) {
      const pageMetaDto = new PageMetaDto({
        itemCount: 0,
        pageOptionsDto,
      });

      return new PageDto(
        RubricNameDto,
        plainToInstance(RubricNameDto, [], {
          excludeExtraneousValues: true,
        }),
        pageMetaDto,
      );
    }

    // Step 2: Get owners for each type using separate queries (avoids cartesian product)
    const rubricNameIds = entities.map((e) => e.id);

    // Fetch owners in parallel for better performance
    const [
      organizationOwners,
      classOwners,
      classTopicOwners,
      assignmentOwners,
    ] = await Promise.all([
      // Organization owners
      this.rubricNameRepository.manager
        .createQueryBuilder(Organization, 'org')
        .select('org.rubricNameId', 'rubricNameId')
        .addSelect('org.id', 'id')
        .addSelect('org.organizationName', 'name')
        .where('org.rubricNameId IN (:...ids)', { ids: rubricNameIds })
        .andWhere('org.deletedAt IS NULL')
        .getRawMany(),

      // Class owners
      this.rubricNameRepository.manager
        .createQueryBuilder(Classes, 'class')
        .select('class.rubricNameId', 'rubricNameId')
        .addSelect('class.id', 'id')
        .addSelect('class.className', 'name')
        .where('class.rubricNameId IN (:...ids)', { ids: rubricNameIds })
        .andWhere('class.deletedAt IS NULL')
        .getRawMany(),

      // ClassTopic owners
      this.rubricNameRepository.manager
        .createQueryBuilder(ClassTopic, 'classTopic')
        .select('classTopic.rubricNameId', 'rubricNameId')
        .addSelect('classTopic.id', 'id')
        .addSelect('classTopic.title', 'name')
        .where('classTopic.rubricNameId IN (:...ids)', { ids: rubricNameIds })
        .andWhere('classTopic.deletedAt IS NULL')
        .getRawMany(),

      // Assignment owners
      this.rubricNameRepository.manager
        .createQueryBuilder(Assignment, 'assignment')
        .select('assignment.rubricNameId', 'rubricNameId')
        .addSelect('assignment.id', 'id')
        .addSelect('assignment.assignmentName', 'name')
        .where('assignment.rubricNameId IN (:...ids)', { ids: rubricNameIds })
        .andWhere('assignment.deletedAt IS NULL')
        .getRawMany(),
    ]);

    // Step 3: Build owners map for O(1) lookup
    const ownersMap = new Map<number, RubricNameOwnerDto[]>();

    // Helper function to add owners to map
    const addOwners = (
      owners: Array<{ rubricNameId: number; id: number; name: string }>,
      type: RUBRIC_NAME_OBJECT_TYPE,
    ) => {
      owners.forEach((owner) => {
        if (!ownersMap.has(owner.rubricNameId)) {
          ownersMap.set(owner.rubricNameId, []);
        }
        ownersMap.get(owner.rubricNameId)!.push({
          id: owner.id,
          name: owner.name,
          type,
        });
      });
    };

    addOwners(organizationOwners, RUBRIC_NAME_OBJECT_TYPE.ORGANIZATION);
    addOwners(classOwners, RUBRIC_NAME_OBJECT_TYPE.CLASS);
    addOwners(classTopicOwners, RUBRIC_NAME_OBJECT_TYPE.LESSON);
    addOwners(assignmentOwners, RUBRIC_NAME_OBJECT_TYPE.ASSIGNMENT);

    // Step 4: Combine entities with owners
    const transformedEntities = entities.map((entity) => ({
      ...entity,
      owners: ownersMap.get(entity.id) || [],
    }));

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      RubricNameDto,
      plainToInstance(RubricNameDto, transformedEntities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllGlobalRubricNames(
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<RubricNameDto>> {
    const queryBuilder =
      this.rubricNameRepository.createQueryBuilder('rubricName');
    queryBuilder.where('rubricName.languageId = :lang', {
      lang: this.languageContext.getID(),
    });
    queryBuilder.andWhere('rubricName.organizationId IS NULL');

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('rubricName.rubricName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    queryBuilder
      .orderBy('rubricName.order', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      RubricNameDto,
      plainToInstance(RubricNameDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllForFilters(organization?: OrganizationDto): Promise<EnumDto[]> {
    const data = await this.rubricNameRepository.find({
      where: [
        {
          language: { id: this.languageContext.getID() },
          organization: organization ? { id: organization.id } : undefined,
        },
      ],
      order: {
        order: 'ASC',
      },
    });

    return data.map((item) => ({
      id: item.id,
      name: item.rubricName,
      display: item.rubricName,
    }));
  }

  async findRubricNameByObjectType(
    objectType: RUBRIC_NAME_OBJECT_TYPE,
    objectId: number,
  ): Promise<RubricNameDto> {
    let rubricName: RubricName | null = null;

    switch (objectType) {
      case RUBRIC_NAME_OBJECT_TYPE.ORGANIZATION:
        const organization = await this.rubricNameRepository.manager.findOne(
          Organization,
          {
            where: { id: objectId },
            relations: ['rubricName'],
          },
        );
        rubricName = organization?.rubricName;
        break;

      case RUBRIC_NAME_OBJECT_TYPE.CLASS:
        const classEntity = await this.rubricNameRepository.manager.findOne(
          Classes,
          {
            where: { id: objectId },
            relations: [
              'rubricName',
              'organization',
              'organization.rubricName',
            ],
          },
        );

        // If class has rubric name, use it, otherwise use organization rubric name
        rubricName =
          classEntity?.rubricName || classEntity?.organization?.rubricName;
        break;

      case RUBRIC_NAME_OBJECT_TYPE.LESSON:
        const classTopic = await this.rubricNameRepository.manager.findOne(
          ClassTopic,
          {
            where: { id: objectId },
            relations: [
              'rubricName',
              'class',
              'class.rubricName',
              'class.organization',
              'class.organization.rubricName',
            ],
          },
        );
        // If lesson has rubric name, use it, otherwise use class rubric name, otherwise use organization rubric name
        rubricName =
          classTopic?.rubricName ||
          classTopic?.class?.rubricName ||
          classTopic?.class?.organization?.rubricName;
        break;

      case RUBRIC_NAME_OBJECT_TYPE.ASSIGNMENT:
        const assignment = await this.rubricNameRepository.manager.findOne(
          Assignment,
          {
            where: { id: objectId },
            relations: [
              'rubricName',
              'classTopic',
              'classTopic.rubricName',
              'classTopic.class',
              'classTopic.class.rubricName',
              'classTopic.class.organization',
              'classTopic.class.organization.rubricName',
            ],
          },
        );
        // If assignment has rubric name, use it, otherwise use lesson rubric name, otherwise use class rubric name, otherwise use organization rubric name
        rubricName =
          assignment?.rubricName ||
          assignment?.classTopic?.rubricName ||
          assignment?.classTopic?.class?.rubricName ||
          assignment?.classTopic?.class?.organization?.rubricName;
        break;

      default:
        throw new Error(`Invalid object type: ${objectType}`);
    }

    if (!rubricName) {
      return null;
    }

    return plainToInstance(RubricNameDto, rubricName, {
      excludeExtraneousValues: true,
    });
  }
}
