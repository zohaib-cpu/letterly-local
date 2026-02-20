import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Email } from '../entities/email.entity';
import { EmailProviderService } from './email-provider.service';
import { EmailService } from './email.service';
import { OnEvent } from '@nestjs/event-emitter';
import { EmailGenerationService } from './email-generation.service';

@Injectable()
export class EmailProcessingService {
  private readonly logger = new Logger(EmailService.name);

  constructor(
    @InjectRepository(Email)
    private emailRepository: Repository<Email>,
    private emailService: EmailService,
    private emailProviderService: EmailProviderService,
    private emailGenerationService: EmailGenerationService,
  ) {}

  @OnEvent('emails.cron')
  async processUnsentEmails(): Promise<void> {
    this.logger.log('Processing unsent emails');

    const unsentEmails = await this.emailService.findUnprocessed();

    for (const email of unsentEmails) {
      try {
        const emailData = await this.emailGenerationService.generate(email.id);

        await this.emailProviderService.sendEmail(
          {
            name: emailData.toName,
            email: emailData.to,
          },
          emailData.subject,
          emailData.body,
        );

        // Update email flags after successful send
        await this.emailService.update(email.id, {
          processed: true,
          processingDateTime: new Date(),
        });
      } catch (error) {
        this.logger.error(`Failed to send email ${email.id}:`, error);
      }
    }

    this.logger.log(`Processed ${unsentEmails.length} emails`);
  }
}
