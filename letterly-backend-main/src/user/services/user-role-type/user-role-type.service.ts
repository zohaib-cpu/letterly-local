import { Injectable } from '@nestjs/common';
import { UserRoleType } from '../../entities/user-role-type.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { UserRoleTypeDto } from '../../dto/user-role-type.dto';

@Injectable()
export class UserRoleTypeService {
  constructor(
    @InjectRepository(UserRoleType)
    private readonly userRoleTypeRepository: Repository<UserRoleType>,
  ) {}

  async findAll(
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<UserRoleTypeDto>> {
    const queryBuilder =
      this.userRoleTypeRepository.createQueryBuilder('userRoleType');

    queryBuilder
      .orderBy('userRoleType.roleTypeName', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(UserRoleTypeDto, entities, pageMetaDto);
  }
}
