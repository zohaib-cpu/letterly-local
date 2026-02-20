import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { Repository } from 'typeorm';
import { Assignment } from '../../assignments/entities/assignment.entity';
import { Submission } from '../../assignments/entities/submission.entity';
import { PageMetaDto } from '../../common/dto/page-meta.dto';
import { PageOptionsDto } from '../../common/dto/page-options.dto';
import { PageDto } from '../../common/dto/page.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UserDto } from '../../user/dto/user.dto';
import { User } from '../../user/entities/user.entity';
import { EVENT_RECORD_TYPE } from '../constants/event-record-type-ids.constant';
import { CreateEventDto } from '../dto/create-event.dto';
import { EventSubmissionSubmittedDto } from '../dto/event-submission-submitted.dto';
import { EventDto } from '../dto/event.dto';
import { UpdateEventDto } from '../dto/update-event.dto';
import { Event } from '../entities/event.entity';

@Injectable()
export class EventsService {
  private readonly logger = new Logger(EventsService.name);

  constructor(
    @InjectRepository(Event)
    private readonly eventRepository: Repository<Event>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,
    @InjectRepository(Submission)
    private readonly submissionRepository: Repository<Submission>,
  ) {}

  async create(
    organization: OrganizationDto,
    createEventDto: CreateEventDto,
  ): Promise<EventDto> {
    const eventEntity = this.eventRepository.create({
      eventRecordType: { id: createEventDto.eventRecordTypeId },
      relatedRecordId: createEventDto.relatedRecordId,
      organization: { id: organization.id },
      processed: createEventDto.processed ?? false,
    });

    await this.eventRepository.save(eventEntity);

    return plainToInstance(EventDto, eventEntity, {
      excludeExtraneousValues: true,
    });
  }

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<EventDto>> {
    const queryBuilder = this.eventRepository
      .createQueryBuilder('event')
      .leftJoinAndSelect('event.eventRecordType', 'eventRecordType');

    queryBuilder
      .where('event.organizationId = :organization', {
        organization: organization.id,
      })
      .orderBy('event.createdAt', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      EventDto,
      plainToInstance(EventDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findUnprocessed(organization?: OrganizationDto): Promise<EventDto[]> {
    const queryBuilder = this.eventRepository
      .createQueryBuilder('event')
      .leftJoinAndSelect('event.eventRecordType', 'eventRecordType')
      .leftJoinAndSelect('event.organization', 'organization');

    queryBuilder.where(
      'event.processed = :processed AND event.processingAttempts < :maxAttempts',
      {
        processed: false,
        maxAttempts: 2,
      },
    );

    if (organization) {
      queryBuilder.andWhere('event.organizationId = :organizationId', {
        organizationId: organization.id,
      });
    }

    queryBuilder.orderBy('event.createdAt', 'ASC').take(100);

    const { entities } = await queryBuilder.getRawAndEntities();

    return plainToInstance(EventDto, entities, {
      excludeExtraneousValues: true,
    });
  }

  async findOne(id: number): Promise<EventDto> {
    const event = await this.eventRepository.findOne({ where: { id } });

    if (!event) {
      throw new NotFoundException(`Event with ID "${id}" not found`);
    }

    return plainToInstance(EventDto, event, {
      excludeExtraneousValues: true,
    });
  }

  async markAsProcessed(id: number): Promise<boolean> {
    try {
      const result = await this.update(id, { processed: true });

      return !!result;
    } catch (error) {
      if (error instanceof NotFoundException) {
        return false;
      }

      throw error;
    }
  }

  async markAsProcessingFailed(event: EventDto): Promise<boolean> {
    try {
      const result = await this.update(event.id, {
        processingAttempts: event.processingAttempts + 1,
      });

      return !!result;
    } catch (error) {
      if (error instanceof NotFoundException) {
        return false;
      }
      throw error;
    }
  }

  async update(id: number, updateEventDto: UpdateEventDto): Promise<EventDto> {
    // Force using the master connection for updates, as replicas are read-only
    const queryRunner =
      this.eventRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();

    try {
      const eventRepository = queryRunner.manager.getRepository(Event);

      const eventEntity = await eventRepository.findOne({
        where: {
          id: id,
        },
      });

      if (!eventEntity) {
        throw new NotFoundException(`Event with ID "${id}" not found`);
      }

      await eventRepository.update(id, updateEventDto);

      const updatedEvent = eventRepository.merge(eventEntity, updateEventDto);

      return plainToInstance(EventDto, updatedEvent, {
        excludeExtraneousValues: true,
      });
    } finally {
      await queryRunner.release();
    }
  }

  @OnEvent('submission.submitted')
  async handleSubmissionSubmitted(payload: EventSubmissionSubmittedDto) {
    const { organizationId, submissionId } = payload;

    const eventEntity = this.eventRepository.create({
      eventRecordType: { id: EVENT_RECORD_TYPE.SUBMISSION.NEW_RECORD },
      relatedRecordId: submissionId,
      organization: { id: organizationId },
      processed: false,
    });

    await this.eventRepository.save(eventEntity);
  }

  @OnEvent('users.sunday-reminder')
  async handleSundayReminder() {
    this.logger.log('Sunday reminder event received');
    await this.generateUsersEvents(EVENT_RECORD_TYPE.USER.SUNDAY_CHECK_IN);
  }

  @OnEvent('users.wednesday-reminder')
  async handleWednesdayReminder() {
    this.logger.log('Wednesday reminder event received');
    await this.generateUsersEvents(EVENT_RECORD_TYPE.USER.WEDNESDAY_CHECK_IN);
  }

  @OnEvent('users.end-of-week-reminder')
  async handleEndOfWeekReminder() {
    this.logger.log('End of week reminder event received');
    await this.generateUsersEvents(EVENT_RECORD_TYPE.USER.END_OF_WEEK_CHECK_IN);
  }

  private async getActiveStudents(): Promise<UserDto[]> {
    // TODO: Get active students from database
    const users = await this.userRepository.findOne({
      where: {
        id: 1,
        organization: {
          id: 1,
        },
      },
      relations: ['organization'],
    });

    return [users];
  }

  async generateUsersEvents(eventRecordTypeId: number) {
    const activeStudents = await this.getActiveStudents();

    this.logger.log(`Found ${activeStudents.length} active students`);

    for (const student of activeStudents) {
      const eventEntity = this.eventRepository.create({
        eventRecordType: { id: eventRecordTypeId },
        relatedRecordId: student.id,
        organization: { id: student.organization.id },
        processed: false,
      });

      await this.eventRepository.save(eventEntity);
    }
  }

  async loadDataForEvent(eventId: number) {
    const entity = await this.eventRepository.findOne({
      where: { id: eventId },
      relations: ['eventRecordType'],
    });

    if (!entity) {
      this.logger.error(
        `[loadDataForEvent] Event with ID "${eventId}" not found`,
      );
      return null;
    }

    if (
      Object.values(EVENT_RECORD_TYPE.SUBMISSION).includes(
        Number(entity.eventRecordType.id),
      )
    ) {
      return await this.submissionRepository.findOne({
        where: { id: entity.relatedRecordId },
        relations: [
          'assignment',
          'assignment.classTopic',
          'assignment.classTopic.class',
          'assignment.classTopic.topic',
        ],
      });
    }

    if (
      Object.values(EVENT_RECORD_TYPE.ASSIGNMENT).includes(
        Number(entity.eventRecordType.id),
      )
    ) {
      return await this.assignmentRepository.findOne({
        where: { id: entity.relatedRecordId },
        relations: ['classTopic', 'classTopic.class', 'classTopic.topic'],
      });
    }

    return null;
  }
}
