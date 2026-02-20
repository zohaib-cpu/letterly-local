import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { UserService } from '../user/user.service';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { plainToInstance } from 'class-transformer';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { AttributeDto } from '../../dto/attribute/attribute.dto';
import { UserAttribute } from '../../entities/user-attribute.entity';
import { UserAttributeSearchDto } from '../../dto/user-attribute/user-attribute-search.dto';
import { UserAttributeDto } from '../../dto/user-attribute/user-attribute.dto';
import { CreateUserAttributeDto } from '../../dto/user-attribute/create-user-attribute.dto';
import { AttributeService } from '../attribute/attribute.service';
import { UpdateUserAttributeDto } from '../../dto/user-attribute/update-user-attribute.dto';

@Injectable()
export class UserAttributeService {
  constructor(
    @InjectRepository(UserAttribute)
    private readonly userAttributeRepository: Repository<UserAttribute>,
    private readonly configService: ConfigService,
    private readonly languageContext: LanguageContext,
    private readonly userService: UserService,
    private readonly attributeService: AttributeService,
  ) {}

  async findAll(
    organization: OrganizationDto | null = null,
    pageOptionsDto: UserAttributeSearchDto,
  ): Promise<PageDto<UserAttributeDto>> {
    const queryBuilder =
      this.userAttributeRepository.createQueryBuilder('userAttribute');

    queryBuilder.innerJoinAndSelect(
      'userAttribute.organization',
      'organization',
    );
    queryBuilder.innerJoinAndSelect('userAttribute.user', 'user');
    queryBuilder.innerJoinAndSelect('userAttribute.attribute', 'attribute');
    queryBuilder.innerJoinAndSelect(
      'attribute.attributeDataType',
      'attributeDataType',
    );

    if (organization) {
      queryBuilder.where('organization.id = :organizationId', {
        organizationId: organization.id,
      });
    }

    if (pageOptionsDto.userId) {
      queryBuilder.andWhere('user.id = :userId', {
        userId: pageOptionsDto.userId,
      });
    }

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        '(attribute.attributeName ILIKE :search OR attribute.code ILIKE :search)',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    return new PageDto(
      UserAttributeDto,
      plainToInstance(UserAttributeDto, entities, {
        excludeExtraneousValues: true,
      }),
      new PageMetaDto({ itemCount, pageOptionsDto }),
    );
  }

  async findOne(id: number, studentId: number, organization: OrganizationDto) {
    const attribute = await this.userAttributeRepository.findOne({
      where: {
        attribute: { id },
        user: { id: studentId },
        organization: { id: organization.id },
      },
      relations: [
        'organization',
        'user',
        'attribute',
        'attribute.attributeDataType',
      ],
    });

    if (!attribute) {
      throw new NotFoundException('Attribute not found');
    }

    return plainToInstance(UserAttributeDto, attribute, {
      excludeExtraneousValues: true,
    });
  }

  async create(
    createUserAttributeDto: CreateUserAttributeDto,
    organization: OrganizationDto,
  ) {
    const attribute = await this.attributeService.findOne(
      createUserAttributeDto.attributeId,
      organization,
    );

    const validatedValue = this.validateValue(
      createUserAttributeDto.value,
      attribute,
    );

    const userAttribute = this.userAttributeRepository.create({
      attribute: { id: createUserAttributeDto.attributeId },
      user: { id: createUserAttributeDto.userId },
      organization: { id: organization.id },
      value: validatedValue,
    });

    const savedUserAttribute =
      await this.userAttributeRepository.save(userAttribute);

    return plainToInstance(UserAttributeDto, savedUserAttribute, {
      excludeExtraneousValues: true,
    });
  }

  async update(
    organization: OrganizationDto,
    updateUserAttributeDto: UpdateUserAttributeDto,
  ) {
    const attribute = await this.attributeService.findOne(
      updateUserAttributeDto.attributeId,
      organization,
    );

    const validatedValue = this.validateValue(
      updateUserAttributeDto.value,
      attribute,
    );

    await this.userAttributeRepository.update(
      {
        user: { id: updateUserAttributeDto.userId },
        attribute: { id: updateUserAttributeDto.attributeId },
        organization: { id: organization.id },
      },
      {
        value: validatedValue,
      },
    );

    return plainToInstance(
      UserAttributeDto,
      await this.findOne(
        updateUserAttributeDto.attributeId,
        updateUserAttributeDto.userId,
        organization,
      ),
      {
        excludeExtraneousValues: true,
      },
    );
  }

  private validateValue(inputValue: string, attribute: AttributeDto) {
    if (attribute.attributeDataType.code === 'VARCHAR') {
      if (typeof inputValue !== 'string') {
        throw new BadRequestException('Value must be a string');
      }
    }

    if (attribute.attributeDataType.code === 'BOOLEAN') {
      if (
        inputValue.toLowerCase() === 'true' ||
        inputValue.toLowerCase() === '1'
      ) {
        inputValue = 'true';
      } else if (
        inputValue.toLowerCase() === 'false' ||
        inputValue.toLowerCase() === '0'
      ) {
        inputValue = 'false';
      } else {
        throw new BadRequestException('Value must be a boolean');
      }
    }

    if (attribute.attributeDataType.code === 'INTEGER') {
      const value = Number(inputValue);

      if (isNaN(value) || !Number.isInteger(value)) {
        throw new BadRequestException('Value must be a number');
      }
    }

    if (attribute.attributeDataType.code === 'FLOAT') {
      const value = parseFloat(inputValue);
      const isInteger = Number.isInteger(value);
      const hasDecimalPoint = inputValue.includes('.');

      if (isNaN(value) || (isInteger && !hasDecimalPoint)) {
        throw new BadRequestException('Value must be a type of float');
      }
    }

    return inputValue;
  }

  async remove(
    studentId: number,
    attributeId: number,
    organization: OrganizationDto,
  ) {
    const removed = await this.userAttributeRepository.delete({
      user: { id: studentId },
      attribute: { id: attributeId },
      organization: { id: organization.id },
    });

    if (!removed.affected) {
      throw new NotFoundException('Attribute not found');
    }
  }
}
