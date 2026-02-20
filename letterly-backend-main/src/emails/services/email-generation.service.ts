import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmailTemplate } from '../entities/email-template.entity';
import { Email } from '../entities/email.entity';
import { EmailDto } from '../dto/email.dto';
import * as Handlebars from 'handlebars';
import * as he from 'he';
import { GenerateEmailDataDto } from '../dto/generate-email-data.dto';
import { GenerateEmailDistributionStringDto } from '../dto/generate-email-distribution-string.dto';
import { emailWrapperTemplate } from '../templates/email-wrapper.template';
import { ConfigService } from '@nestjs/config';
import { DefaultsService } from '../../defaults/defaults.service';
@Injectable()
export class EmailGenerationService {
  private readonly htmlWrapper: HandlebarsTemplateDelegate;

  constructor(
    @InjectRepository(EmailTemplate)
    private emailTemplateRepository: Repository<EmailTemplate>,
    @InjectRepository(Email)
    private emailRepository: Repository<Email>,
    private configService: ConfigService,
    private defaultsService: DefaultsService,
  ) {
    // Load the HTML wrapper template
    this.htmlWrapper = Handlebars.compile(emailWrapperTemplate);
  }

  // Generate email data for sending
  async generate(id: number): Promise<GenerateEmailDataDto> {
    const queryBuilder = this.emailRepository.createQueryBuilder('email');

    queryBuilder
      .where('email.id = :id', { id: id })
      .leftJoinAndSelect('email.emailTemplate', 'emailTemplate')
      .leftJoinAndSelect('email.user', 'user')
      .leftJoinAndSelect('user.userEmail', 'userEmail')
      .leftJoinAndSelect('email.organization', 'organization')
      .leftJoinAndSelect('email.createdByUser', 'createdByUser')
      .leftJoinAndSelect('createdByUser.userEmail', 'createdByUserEmail');

    const email = await queryBuilder.getOne();

    if (!email) {
      throw new NotFoundException(`Email with ID "${id}" not found`);
    }

    if (!email.emailTemplate) {
      throw new NotFoundException(`Email template not found for email ${id}`);
    }

    const templateData = await this.prepareTemplateData(email);
    const processedSubject = this.processTemplate(email.emailTemplate.subject, {
      ...templateData,
    });
    const processedBody = email.distributionString;

    // Apply the HTML wrapper
    const htmlContent = this.htmlWrapper({
      ...templateData,
      subject: processedSubject,
      body: processedBody,
      currentYear: new Date().getFullYear(),
    });

    const toEmailAddress = email?.user?.userEmail?.email || email?.emailAddress;

    return {
      id: email.id,
      subject: he.decode(processedSubject),
      body: he.decode(htmlContent),
      to: toEmailAddress,
      from: email.createdByUser
        ? email.createdByUser.userEmail.email
        : email.organization.pointOfContactEmailAddress,
      toName: email?.user?.firstName || '',
    };
  }

  async generateDistributionString(
    emailData: GenerateEmailDistributionStringDto,
  ): Promise<string> {
    const template = await this.emailTemplateRepository.findOne({
      where: { id: emailData.emailTemplateId },
    });

    if (!template) {
      throw new NotFoundException(
        `Email template not found for id ${emailData.emailTemplateId}`,
      );
    }

    const compiledTemplate = Handlebars.compile(template.text);

    return compiledTemplate(emailData.data);
  }

  private async prepareTemplateData(email: EmailDto): Promise<any> {
    return {
      email: email,
      user: email.user,
      organization: email.organization,
      frontendUrl: await this.defaultsService.getFrontendUrl(
        email.organization.organizationShortName,
      ),
      // You can add more context data here
    };
  }

  private processTemplate(template: string, data: any): string {
    const compiledTemplate = Handlebars.compile(template);
    return compiledTemplate(data);
  }
}
