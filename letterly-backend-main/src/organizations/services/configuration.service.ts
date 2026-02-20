import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Configuration } from '../entities/configuration.entity';
import { CreateConfigurationDto } from '../dto/configuration/create-configuration.dto';
import { UpdateConfigurationDto } from '../dto/configuration/update-configuration.dto';
import { ConfigurationDto } from '../dto/configuration/configuration.dto';
import { Organization } from '../entities/organization.entity';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class ConfigurationService {
  constructor(
    @InjectRepository(Configuration)
    private readonly configurationRepository: Repository<Configuration>,
  ) {}

  async create(
    organization: number,
    createConfigurationDto: CreateConfigurationDto,
  ): Promise<ConfigurationDto> {
    const configuration = this.configurationRepository.create({
      organization: { id: organization } as Organization,
      ...createConfigurationDto,
    });

    await this.configurationRepository.save(configuration);

    return plainToInstance(ConfigurationDto, configuration, {
      excludeExtraneousValues: true,
    });
  }

  async findOne(organization: number): Promise<ConfigurationDto> {
    const configuration = await this.configurationRepository
      .createQueryBuilder('configuration')
      .where('configuration.organizationId = :organization', { organization })
      .getOne();

    if (!configuration) {
      throw new NotFoundException(
        `Configuration for the organization ID "${organization}" not found`,
      );
    }

    return plainToInstance(ConfigurationDto, configuration, {
      excludeExtraneousValues: true,
    });
  }

  async update(
    organization: number,
    id: number,
    updateConfigurationDto: UpdateConfigurationDto,
  ): Promise<ConfigurationDto> {
    const configuration = await this.configurationRepository.preload({
      id: id,
      organization: { id: organization } as Organization,
      ...updateConfigurationDto,
    });

    if (!configuration) {
      throw new NotFoundException(`Configuration with ID "${id}" not found`);
    }

    await this.configurationRepository.save(configuration);

    return plainToInstance(ConfigurationDto, configuration, {
      excludeExtraneousValues: true,
    });
  }
}
