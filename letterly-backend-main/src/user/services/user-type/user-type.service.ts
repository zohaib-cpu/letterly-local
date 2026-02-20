import { Injectable } from '@nestjs/common';
import { UserType } from '../../entities/user-type.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { BookmarkDto } from '../../../bookmarks/dto/bookmark/bookmark.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { GetUserTypesDto } from '../../dto/get-user-types.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { UserTypeDto } from '../../dto/user-type.dto';
import { USER_TYPE } from '../../constants/user-type.constant';

@Injectable()
export class UserTypeService {
  constructor(
    @InjectRepository(UserType)
    private readonly userTypeRepository: Repository<UserType>,
  ) {}

  async findAll(
    pageOptionsDto: GetUserTypesDto,
  ): Promise<PageDto<UserTypeDto>> {
    const queryBuilder = this.userTypeRepository.createQueryBuilder('userType');

    // Filter out letterly administrator if user is not letterly administrator
    if (
      typeof pageOptionsDto.userType === 'number' &&
      pageOptionsDto.userType !== USER_TYPE.LETTERLY_ADMINISTRATOR
    ) {
      queryBuilder.where('id != :letterlyAdmin', {
        letterlyAdmin: USER_TYPE.LETTERLY_ADMINISTRATOR,
      });
    }

    // Filter out super administrator if user is not super administrator or letterly administrator
    if (
      typeof pageOptionsDto.userType === 'number' &&
      pageOptionsDto.userType !== USER_TYPE.SUPER_ADMINISTRATOR &&
      pageOptionsDto.userType !== USER_TYPE.LETTERLY_ADMINISTRATOR
    ) {
      queryBuilder.andWhere('id != :superAdmin', {
        superAdmin: USER_TYPE.SUPER_ADMINISTRATOR,
      });
    }

    queryBuilder
      .orderBy('userType.userType', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(BookmarkDto, entities, pageMetaDto);
  }
}
