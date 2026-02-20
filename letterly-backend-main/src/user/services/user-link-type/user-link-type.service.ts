import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { plainToInstance } from 'class-transformer';
import { UserLinkType } from '../../entities/user-link-type.entity';
import { UserLinkTypeDto } from '../../dto/user-link-type.dto';
import {
  USER_LINK_TYPE_PARENT_GUARDIAN,
  USER_LINK_TYPE_PARENT_GUARDIAN_STUDENT,
} from '../../constants/user-link-type.constant';
import { EnumDto } from '../../../common/dto/enum.dto';

@Injectable()
export class UserLinkTypeService {
  constructor(
    @InjectRepository(UserLinkType)
    private readonly userLinkTypeRepository: Repository<UserLinkType>,
  ) {}

  async findAll(
    pageOptionsDto: PageOptionsDto,
    household?: boolean,
  ): Promise<PageDto<UserLinkTypeDto>> {
    const queryBuilder =
      this.userLinkTypeRepository.createQueryBuilder('userLinkType');

    queryBuilder
      .orderBy('userLinkType.id', pageOptionsDto.order)
      .innerJoinAndSelect('userLinkType.relationshipType', 'relationshipType')
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (household !== undefined) {
      queryBuilder.andWhere('userLinkType.householdMember = :household', {
        household,
      });
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      UserLinkTypeDto,
      plainToInstance(UserLinkTypeDto, entities, {
        excludeExtraneousValues: false,
      }),
      pageMetaDto,
    );
  }

  async getGuardiansAndParents(): Promise<EnumDto[]> {
    const queryBuilder =
      this.userLinkTypeRepository.createQueryBuilder('userLinkType');

    queryBuilder.where('userLinkType.id IN (:...ids)', {
      ids: Object.values(USER_LINK_TYPE_PARENT_GUARDIAN),
    });

    queryBuilder.innerJoinAndSelect(
      'userLinkType.relationshipType',
      'relationshipType',
    );

    const { entities } = await queryBuilder.getRawAndEntities();

    const enumDtos = entities.map((entity) => {
      return {
        id: entity.id,
        code: entity.code,
        name: entity.relationshipType.relationshipType,
        display: entity.relationshipType.relationshipType,
      };
    });

    return plainToInstance(EnumDto, enumDtos, {
      excludeExtraneousValues: false,
    });
  }

  async getGuardiansAndParentsStudent(): Promise<EnumDto[]> {
    const queryBuilder =
      this.userLinkTypeRepository.createQueryBuilder('userLinkType');

    queryBuilder.where('userLinkType.id IN (:...ids)', {
      ids: Object.values(USER_LINK_TYPE_PARENT_GUARDIAN_STUDENT),
    });

    queryBuilder.innerJoinAndSelect(
      'userLinkType.relationshipType',
      'relationshipType',
    );

    const { entities } = await queryBuilder.getRawAndEntities();

    const enumDtos = entities.map((entity) => {
      return {
        id: entity.id,
        code: entity.code,
        name: entity.relationshipType.relationshipType,
        display: entity.relationshipType.relationshipType,
      };
    });

    return plainToInstance(EnumDto, enumDtos, {
      excludeExtraneousValues: false,
    });
  }
}
