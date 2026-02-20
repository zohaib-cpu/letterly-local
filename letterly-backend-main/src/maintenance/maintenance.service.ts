import { Injectable, Logger } from '@nestjs/common';
import { EmailProviderService } from '../emails/services/email-provider.service';
import { StatusDto } from '../common/dto/status.dto';

@Injectable()
export class MaintenanceService {
  private readonly logger = new Logger(MaintenanceService.name);

  constructor(private readonly emailProviderService: EmailProviderService) {}

  async email(
    email: string,
    name: string,
    subject: string,
    content: string = undefined,
  ): Promise<StatusDto> {
    try {
      const msg = await this.emailProviderService.sendEmail(
        { email, name: name || 'Test name' },
        subject || 'Letterly maintenance test',
        content || 'This is a test email from the maintenance service',
      );

      const responseCode = msg[0].statusCode;

      if (
        responseCode === 200 ||
        responseCode === 201 ||
        responseCode === 202
      ) {
        return {
          status: true,
          details: 'Email sent successfully',
        };
      } else {
        return {
          status: false,
          details: {
            msg: 'Email not sent',
            code: responseCode,
            response: msg,
          },
        };
      }
    } catch (error) {
      return {
        status: false,
        details: {
          msg: 'Failed to send email',
          data: error?.cause?.response?.body?.errors || error.toString(),
        },
      };
    }
  }
}
