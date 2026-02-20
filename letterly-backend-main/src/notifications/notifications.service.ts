import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Email } from '../emails/entities/email.entity';
import { Repository } from 'typeorm';
import { PageDto } from '../common/dto/page.dto';
import { PageMetaDto } from '../common/dto/page-meta.dto';
import { NotificationFilterDto } from './dto/notification-filter.dto';
import { EmailService } from '../emails/services/email.service';
import { OrganizationDto } from '../organizations/dto/organization/organization.dto';
import { UserDto } from '../user/dto/user.dto';
import { NotificationEmailDto } from './dto/notification-email.dto';
import { NotificationEmailFullDto } from './dto/notification-email-full.dto';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Email)
    private readonly emailRepository: Repository<Email>,
    private readonly emailService: EmailService,
  ) {}

  async findUserNotifications(
    id: number,
    pageOptionsDto: NotificationFilterDto,
    organization?: OrganizationDto,
  ): Promise<PageDto<NotificationEmailDto>> {
    const queryBuilder = this.emailRepository.createQueryBuilder('email');

    queryBuilder
      .leftJoinAndSelect('email.emailStatus', 'emailStatus')
      .leftJoinAndSelect('email.event', 'event')
      .leftJoinAndSelect('event.eventRecordType', 'eventRecordType')
      .where(
        'email.userId = :userId AND email.notificationString IS NOT NULL',
        { userId: id },
      );

    if (organization) {
      queryBuilder.andWhere('email.organizationId = :organization', {
        organization: organization.id,
      });
    }

    if (pageOptionsDto.acknowledged !== undefined) {
      queryBuilder.andWhere('email.acknowledged = :acknowledged', {
        acknowledged: pageOptionsDto.acknowledged,
      });
    }

    if (pageOptionsDto.createdFrom) {
      queryBuilder.andWhere('email.processingDateTime >= :createdFrom', {
        createdFrom: pageOptionsDto.createdFrom,
      });
    }

    if (pageOptionsDto.createdTo) {
      queryBuilder.andWhere('email.processingDateTime <= :createdTo', {
        createdTo: pageOptionsDto.createdTo,
      });
    }

    if (pageOptionsDto.recordTypeId) {
      if (Array.isArray(pageOptionsDto.recordTypeId)) {
        queryBuilder.andWhere('eventRecordType.id IN (:...recordTypeId)', {
          recordTypeId: pageOptionsDto.recordTypeId,
        });
      } else {
        queryBuilder.andWhere('eventRecordType.id = :recordTypeId', {
          recordTypeId: pageOptionsDto.recordTypeId,
        });
      }
    }

    queryBuilder
      .orderBy('email.processingDateTime', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      NotificationEmailDto,
      plainToInstance(NotificationEmailDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findUserEmails(
    id: number,
    pageOptionsDto: NotificationFilterDto,
    organization?: OrganizationDto,
  ): Promise<PageDto<NotificationEmailFullDto>> {
    const queryBuilder = this.emailRepository.createQueryBuilder('email');

    queryBuilder
      .leftJoinAndSelect('email.emailStatus', 'emailStatus')
      .leftJoinAndSelect('email.emailTemplate', 'emailTemplate')
      .leftJoinAndSelect('email.createdByUser', 'createdByUser')
      .leftJoinAndSelect('createdByUser.userType', 'userType')
      .leftJoinAndSelect('email.event', 'event')
      .leftJoinAndSelect('event.eventRecordType', 'eventRecordType')
      .where(
        'email.userId = :userId AND email.notificationString IS NOT NULL',
        { userId: id },
      );

    if (organization) {
      queryBuilder.andWhere('email.organizationId = :organization', {
        organization: organization.id,
      });
    }

    if (pageOptionsDto.acknowledged !== undefined) {
      queryBuilder.andWhere('email.acknowledged = :acknowledged', {
        acknowledged: pageOptionsDto.acknowledged,
      });
    }

    if (pageOptionsDto.createdFrom) {
      queryBuilder.andWhere('email.processingDateTime >= :createdFrom', {
        createdFrom: pageOptionsDto.createdFrom,
      });
    }

    if (pageOptionsDto.createdTo) {
      queryBuilder.andWhere('email.processingDateTime <= :createdTo', {
        createdTo: pageOptionsDto.createdTo,
      });
    }

    if (pageOptionsDto.recordTypeId) {
      if (Array.isArray(pageOptionsDto.recordTypeId)) {
        queryBuilder.andWhere('eventRecordType.id IN (:...recordTypeId)', {
          recordTypeId: pageOptionsDto.recordTypeId,
        });
      } else {
        queryBuilder.andWhere('eventRecordType.id = :recordTypeId', {
          recordTypeId: pageOptionsDto.recordTypeId,
        });
      }
    }

    queryBuilder
      .orderBy('email.processingDateTime', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      NotificationEmailFullDto,
      plainToInstance(NotificationEmailFullDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async markAsAcknowledged(id: number, user: UserDto): Promise<boolean> {
    try {
      // Check if the notification belongs to the user
      const notification = await this.emailRepository.findOne({
        where: { id, user: { id: user.id } },
      });

      if (!notification) {
        throw new NotFoundException('Notification not found');
      }

      const result = await this.emailService.update(id, { acknowledged: true });

      return !!result;
    } catch (error) {
      if (error instanceof NotFoundException) {
        return false;
      }

      throw error;
    }
  }
}
