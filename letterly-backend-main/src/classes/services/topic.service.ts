import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Topic } from '../entities/topic.entity';
import { CreateTopicDto } from '../dto/topic/create-topic.dto';
import { UpdateTopicDto } from '../dto/topic/update-topic.dto';
import { TopicDto } from '../dto/topic/topic.dto';
import { PageDto } from '../../common/dto/page.dto';
import { PageMetaDto } from '../../common/dto/page-meta.dto';
import { LanguageContext } from '../../languages/services/language-context.service';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { plainToInstance } from 'class-transformer';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';

@Injectable()
export class TopicService {
  constructor(
    @InjectRepository(Topic)
    private topicRepository: Repository<Topic>,
    private readonly languageContext: LanguageContext,
  ) {}

  async create(
    organization: OrganizationDto,
    createTopicDto: CreateTopicDto,
  ): Promise<TopicDto> {
    const topic = this.topicRepository.create({
      organization: { id: organization.id },
      language: { id: this.languageContext.getID() },
      ...createTopicDto,
    });

    await this.topicRepository.save(topic);

    return plainToInstance(TopicDto, topic, {
      excludeExtraneousValues: true,
    });
  }

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<TopicDto>> {
    const queryBuilder = this.topicRepository.createQueryBuilder('topic');

    queryBuilder
      .orderBy('topic.topicName', pageOptionsDto.order)
      .where('topic.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere('topic.languageId = :lang', {
        lang: this.languageContext.getID(),
      });

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('topic.topicName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    queryBuilder.orderBy('topic.createdAt', pageOptionsDto.order);

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      TopicDto,
      plainToInstance(TopicDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findOne(organization: OrganizationDto, id: number): Promise<TopicDto> {
    const topic = await this.topicRepository.findOne({
      where: {
        id,
        language: { id: this.languageContext.getID() },
        organization: { id: organization.id },
      },
      relations: {
        organization: true,
      },
    });
    if (!topic) {
      throw new NotFoundException(`Topic with ID "${id}" not found`);
    }

    return plainToInstance(TopicDto, topic, {
      excludeExtraneousValues: true,
    });
  }

  async update(
    organization: OrganizationDto,
    id: number,
    updateTopicDto: UpdateTopicDto,
  ): Promise<TopicDto> {
    const topicEntity = await this.topicRepository.findOne({
      where: {
        id,
        language: { id: this.languageContext.getID() },
        organization: { id: organization.id },
      },
    });

    if (!topicEntity) {
      throw new NotFoundException(`Topic with ID "${id}" not found`);
    }

    if (updateTopicDto.topicName) {
      topicEntity.topicName = updateTopicDto.topicName;
    }

    await this.topicRepository.save(topicEntity);

    return plainToInstance(TopicDto, topicEntity, {
      excludeExtraneousValues: true,
    });
  }

  async remove(organization: OrganizationDto, id: number): Promise<void> {
    const result = await this.topicRepository.delete({
      id,
      language: { id: this.languageContext.getID() },
      organization: { id: organization.id },
    });
    if (result.affected === 0) {
      throw new NotFoundException(`Topic with ID "${id}" not found`);
    }
  }
}
