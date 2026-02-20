import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Email } from '../entities/email.entity';
import { EmailDto } from '../dto/email.dto';
import { CreateEmailDto } from '../dto/create-email.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UpdateEmailDto } from '../dto/update-email.dto';
import { plainToInstance } from 'class-transformer';
import { EmailGenerationService } from './email-generation.service';
import { EmailProviderService } from './email-provider.service';
import { EMAIL_STATUS } from '../constants/email-status.constant';
import { UserDto } from '../../user/dto/user.dto';
import { EMAIL_TEMPLATES } from '../constants/email-templates.constant';
import { DefaultsService } from '../../defaults/defaults.service';
@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(
    @InjectRepository(Email)
    private emailRepository: Repository<Email>,
    private emailGenerationService: EmailGenerationService,
    private emailProviderService: EmailProviderService,
    private defaultsService: DefaultsService,
  ) {}

  async create(
    organization: OrganizationDto,
    createEmailDto: CreateEmailDto,
  ): Promise<EmailDto> {
    const emailEntity = this.emailRepository.create({
      ...createEmailDto,
      user: { id: createEmailDto.userId },
      createdByUser: { id: createEmailDto.createdByUserId },
      organization: { id: organization.id },
      event: { id: createEmailDto.eventId },
      emailTemplate: { id: createEmailDto.emailTemplateId },
      emailStatus: { id: createEmailDto.emailStatusId },
      language: { id: 1 }, // TODO: Get proper language
      processed: false,
    });

    await this.emailRepository.save(emailEntity);

    return emailEntity;
  }

  async update(id: number, updateEmailDto: UpdateEmailDto): Promise<EmailDto> {
    const emailEntity = await this.emailRepository.findOne({
      where: {
        id: id,
      },
    });

    if (!emailEntity) {
      throw new NotFoundException(`Email with ID "${id}" not found`);
    }

    await this.emailRepository.update(id, updateEmailDto);

    const updatedEmail = await this.emailRepository.merge(
      emailEntity,
      updateEmailDto,
    );

    return plainToInstance(EmailDto, updatedEmail, {
      excludeExtraneousValues: true,
    });
  }

  async findUnprocessed(): Promise<EmailDto[]> {
    const queryBuilder = this.emailRepository.createQueryBuilder('email');

    queryBuilder
      .where('email.processed = :processed', {
        processed: false,
      })
      .orderBy('email.createdAt', 'ASC')
      .take(100);

    const { entities } = await queryBuilder.getRawAndEntities();

    return plainToInstance(EmailDto, entities, {
      excludeExtraneousValues: true,
    });
  }

  async sendStudentInvitationEmail(
    organization: OrganizationDto,
    emailTemplateId: number,
    emailAddress: string,
    data: any,
    parentId?: number,
  ): Promise<EmailDto> {
    try {
      const distributionString =
        await this.emailGenerationService.generateDistributionString({
          emailTemplateId: emailTemplateId,
          data: data,
        });

      const emailEntity = await this.create(organization, {
        emailAddress: emailAddress,
        createdByUserId: parentId || null,
        emailTemplateId: emailTemplateId,
        processed: false,
        processingDateTime: new Date(),
        eventId: null,
        distributionString: distributionString,
        notificationString: '',
        acknowledged: false,
        emailStatusId: EMAIL_STATUS.STUDENT_INVITATION,
      });

      const emailData = await this.emailGenerationService.generate(
        emailEntity.id,
      );

      await this.emailProviderService.sendEmail(
        {
          name: emailData.toName,
          email: emailData.to,
        },
        emailData.subject,
        emailData.body,
      );

      // Update email flags after successful send
      return await this.update(emailEntity.id, {
        processed: true,
        processingDateTime: new Date(),
      });
    } catch (error) {
      this.logger.error(`Failed to send email to ${emailAddress}:`, error);
    }
  }

  async sendLocalAdministratorCreatedNotification(
    organization: OrganizationDto,
    user: UserDto,
  ): Promise<EmailDto> {
    try {
      const frontendUrl = await this.defaultsService.getFrontendUrl(
        organization.organizationShortName,
      );

      const distributionString =
        await this.emailGenerationService.generateDistributionString({
          emailTemplateId: EMAIL_TEMPLATES.LOCAL_ADMINISTRATOR_CREATED,
          data: {
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.userEmail.email,
            organizationName: organization.organizationName,
            portalUrl:
              `${frontendUrl}/` +
              (organization.organizationShortName || 'letterly') +
              '/admin/all-users?userTypeId=0',
          },
        });

      const emailEntity = await this.create(organization, {
        emailAddress: organization.pointOfContactEmailAddress,
        createdByUserId: user.id,
        emailTemplateId: EMAIL_TEMPLATES.LOCAL_ADMINISTRATOR_CREATED,
        processed: false,
        processingDateTime: new Date(),
        eventId: null,
        distributionString: distributionString,
        notificationString: '',
        acknowledged: false,
        emailStatusId: EMAIL_STATUS.LOCAL_ADMINISTRATOR_CREATED,
      });

      const emailData = await this.emailGenerationService.generate(
        emailEntity.id,
      );

      await this.emailProviderService.sendEmail(
        {
          name: emailData.toName,
          email: emailData.to,
        },
        emailData.subject,
        emailData.body,
      );

      // Update email flags after successful send
      return await this.update(emailEntity.id, {
        processed: true,
        processingDateTime: new Date(),
      });
    } catch (error) {
      this.logger.error(
        `Failed to send email to ${organization.pointOfContactEmailAddress}:`,
        error,
      );
    }
  }
}
