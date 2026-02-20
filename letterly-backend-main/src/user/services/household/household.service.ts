import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Household } from '../../entities/household.entity';
import { plainToInstance } from 'class-transformer';
import { HouseholdDto } from '../../dto/household.dto';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { CreateHouseholdDto } from '../../dto/create-household.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { PageFetchWithSearchDto } from '../../../common/dto/page-fetch-with-search.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { UpdateHouseholdDto } from '../../dto/update-household.dto';
import { LanguageContext } from '../../../languages/services/language-context.service';

@Injectable()
export class HouseholdService {
  constructor(
    @InjectRepository(Household)
    private readonly householdRepository: Repository<Household>,
    private readonly languageContext: LanguageContext,
  ) {}

  async findOne(
    organization: OrganizationDto,
    householdName: string,
  ): Promise<HouseholdDto> {
    const household = this.householdRepository.findOne({
      where: { organization: { id: organization.id }, householdName },
    });

    return plainToInstance(HouseholdDto, household, {
      excludeExtraneousValues: true,
    });
  }

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<HouseholdDto>> {
    const queryBuilder =
      this.householdRepository.createQueryBuilder('household');

    queryBuilder.where('household.organization.id = :organizationId', {
      organizationId: organization.id,
    });

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('household.householdName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    queryBuilder
      .orderBy('household.createdAt', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      HouseholdDto,
      plainToInstance(HouseholdDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findOneOrCreate(
    organization: OrganizationDto,
    householdName: string,
    languageId: number,
  ): Promise<HouseholdDto> {
    const household = await this.findOne(organization, householdName);

    if (household) {
      return household;
    }

    return this.create(organization, {
      householdName,
      languageId,
    });
  }

  async create(
    organization: OrganizationDto,
    createHouseholdDto: CreateHouseholdDto,
  ): Promise<HouseholdDto> {
    const name = await this.generateUniqueName(
      organization,
      createHouseholdDto.householdName,
    );

    const household = this.householdRepository.create({
      organization: { id: organization.id },
      householdName: name,
      language: { id: createHouseholdDto.languageId },
    });

    return plainToInstance(
      HouseholdDto,
      await this.householdRepository.save(household),
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async update(
    organization: OrganizationDto,
    householdId: number,
    updateHouseholdDto: UpdateHouseholdDto,
  ): Promise<HouseholdDto> {
    const household = await this.householdRepository.findOne({
      where: { id: householdId, organization: { id: organization.id } },
    });

    if (!household) {
      throw new NotFoundException('Household not found');
    }

    const updatedHousehold = await this.householdRepository.save({
      ...household,
      ...updateHouseholdDto,
    });

    return plainToInstance(HouseholdDto, updatedHousehold, {
      excludeExtraneousValues: true,
    });
  }

  // Helpers
  async generateUniqueName(
    organization: OrganizationDto,
    householdName: string,
  ): Promise<string> {
    let name = householdName;

    let exists = await this.isHouseholdExist(organization, name);

    while (exists) {
      name = `${householdName}-${Math.floor(Math.random() * 1000)}`;
      exists = await this.isHouseholdExist(organization, name);
    }

    return name;
  }

  async isHouseholdExist(
    organization: OrganizationDto,
    householdName: string,
  ): Promise<boolean> {
    const count = await this.householdRepository.count({
      where: { organization: { id: organization.id }, householdName },
    });

    return count > 0;
  }

  async getHouseholdsCount(organization?: OrganizationDto): Promise<number> {
    if (organization) {
      return await this.householdRepository.count({
        where: { organization: { id: organization.id } },
      });
    }

    return await this.householdRepository.count();
  }
}
