import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { UserService } from '../user/user.service';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { Attribute } from '../../entities/attribute.entity';
import { PageDto } from '../../../common/dto/page.dto';
import { plainToInstance } from 'class-transformer';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { AttributeDto } from '../../dto/attribute/attribute.dto';
import { CreateAttributeDto } from '../../dto/attribute/create-attribute.dto';
import { Language } from '../../../languages/entities/language.entity';
import { toSnakeCase } from '../../../helpers/string';
import { UpdateAttributeDto } from '../../dto/attribute/update-attribute.dto';

@Injectable()
export class AttributeService {
  constructor(
    @InjectRepository(Attribute)
    private readonly attributeRepository: Repository<Attribute>,
    private readonly configService: ConfigService,
    private readonly languageContext: LanguageContext,
    private readonly userService: UserService,
  ) {}

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: PageFetchWithSearchDto,
  ) {
    const queryBuilder =
      this.attributeRepository.createQueryBuilder('attribute');

    queryBuilder.innerJoinAndSelect('attribute.organization', 'organization');
    queryBuilder.innerJoinAndSelect(
      'attribute.attributeDataType',
      'attributeDataType',
    );

    queryBuilder.where('organization.id = :organizationId', {
      organizationId: organization.id,
    });

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        '(attribute.attributeName ILIKE :search OR attribute.code ILIKE :search)',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    queryBuilder.orderBy('attribute.createdAt', 'DESC');

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    return new PageDto(
      AttributeDto,
      plainToInstance(AttributeDto, entities, {
        excludeExtraneousValues: true,
      }),
      new PageMetaDto({ itemCount, pageOptionsDto }),
    );
  }

  async findOne(id: number, organization: OrganizationDto) {
    const attribute = await this.attributeRepository.findOne({
      where: { id, organization: { id: organization.id } },
      relations: ['organization', 'attributeDataType'],
    });

    if (!attribute) {
      throw new NotFoundException('Attribute not found');
    }

    return plainToInstance(AttributeDto, attribute, {
      excludeExtraneousValues: true,
    });
  }

  async create(
    createAttributeDto: CreateAttributeDto,
    organization: OrganizationDto,
  ) {
    const attribute = this.attributeRepository.create({
      ...createAttributeDto,
      organization: { id: organization.id },
    });

    if (!createAttributeDto.languageId) {
      attribute.language = { id: this.languageContext.getID() } as Language;
    }

    attribute.code = toSnakeCase(createAttributeDto.attributeName);

    const savedAttribute = await this.attributeRepository.save(attribute);

    return plainToInstance(AttributeDto, savedAttribute, {
      excludeExtraneousValues: true,
    });
  }

  async update(
    id: number,
    organization: OrganizationDto,
    updateAttributeDto: UpdateAttributeDto,
  ) {
    const attribute = await this.attributeRepository.findOne({
      where: { id, organization: { id: organization.id } },
      relations: ['organization', 'attributeDataType'],
    });

    if (!attribute) {
      throw new NotFoundException('Attribute not found');
    }

    if (updateAttributeDto.attributeName) {
      attribute.attributeName = updateAttributeDto.attributeName;
      attribute.code = toSnakeCase(updateAttributeDto.attributeName);
    }

    await this.attributeRepository.save(attribute);

    return plainToInstance(AttributeDto, await this.findOne(id, organization), {
      excludeExtraneousValues: true,
    });
  }

  async remove(id: number, organization: OrganizationDto) {
    const removed = await this.attributeRepository.softDelete({
      id,
      organization: { id: organization.id },
    });

    if (!removed.affected) {
      throw new NotFoundException('Attribute not found');
    }
  }
}
