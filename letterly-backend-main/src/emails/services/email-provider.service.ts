import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as sendgrid from '@sendgrid/mail';

type EmailConfig = {
  fromEmail: string;
  fromName: string;
  sendgridApiKey: string;
  replyToEmail: string;
};

@Injectable()
export class EmailProviderService {
  private readonly logger = new Logger('EMAIL');
  private readonly config: EmailConfig;

  constructor(private readonly configService: ConfigService) {
    this.logger.log('Sendgrid init');

    this.config = {
      fromEmail: this.configService.get<string>('SENDGRID_EMAIL_FROM'),
      fromName: this.configService.get<string>('SENDGRID_EMAIL_FROM_NAME'),
      sendgridApiKey: this.configService.get<string>('SENDGRID_API_KEY'),
      replyToEmail: this.configService.get<string>('SENDGRID_EMAIL_REPLY_TO'),
    };

    sendgrid.setApiKey(this.config.sendgridApiKey);
  }

  async sendEmail(
    to: { name: string; email: string },
    subject: string,
    content: string,
    isHtml: boolean = true,
  ) {
    const msg: sendgrid.MailDataRequired = {
      to,
      from: {
        email: this.config.fromEmail,
        name: this.config.fromName,
      },
      subject,
      content: [
        {
          type: isHtml ? 'text/html' : 'text/plain',
          value: content,
        },
      ],
    };

    if (this.config.replyToEmail) {
      msg.replyTo = this.config.replyToEmail;
    }

    try {
      const data = await sendgrid.send(msg);

      return data;
    } catch (error) {
      this.logger.error(`Failed to send email ${to.name}<${to.email}>`, error);
      throw new InternalServerErrorException('Failed to send email', {
        cause: error,
      });
    }
  }
}
