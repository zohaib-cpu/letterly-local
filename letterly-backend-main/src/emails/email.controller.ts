import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import {
  UseOrganization,
  Organization,
} from '../organizations/decorators/organization.decorator';
import { User, UseUser } from '../user/decorators/user.decorator';
import { EmailProviderService } from './services/email-provider.service';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { EmailService } from './services/email.service';
import { EmailGenerationService } from './services/email-generation.service';
import { InviteEmailsDto } from './dto/invite-emails.dto';
import { OrganizationDto } from '../organizations/dto/organization/organization.dto';
import { UserDto } from '../user/dto/user.dto';
import { EMAIL_STATUS } from './constants/email-status.constant';
import { EMAIL_TEMPLATES } from './constants/email-templates.constant';
import { EVENT_RECORD_TYPE } from '../events/constants/event-record-type-ids.constant';
import { EventsService } from '../events/services/events.service';
import { UserService } from '../user/services/user/user.service';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';
import { DefaultsService } from '../defaults/defaults.service';

@Controller('emails')
@ApiTags('Emails')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
export class EmailController {
  private readonly logger = new Logger(EmailController.name);

  constructor(
    private readonly emailService: EmailService,
    private emailProviderService: EmailProviderService,
    private emailGenerationService: EmailGenerationService,
    private readonly configService: ConfigService,
    private eventsService: EventsService,
    private userService: UserService,
    private readonly defaultsService: DefaultsService,
  ) {}

  @Post('invite')
  @ApiOperation({ summary: 'Send invite emails' })
  @ApiResponse({
    status: 200,
    description: 'Invite emails sent successfully',
  })
  @UseUser()
  async sendInviteEmails(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Body() inviteEmails: InviteEmailsDto,
  ) {
    const event = await this.eventsService.create(organization, {
      processed: true,
      eventRecordTypeId: EVENT_RECORD_TYPE.USER.INVITE_FRIENDS,
      relatedRecordId: user.id,
    });

    const userEntity = await this.userService.findOne(
      user.cognitoId,
      user.organization.id,
    );

    for (const email of inviteEmails.emails) {
      let emailEntity = null;

      const frontendUrl = await this.defaultsService.getFrontendUrl(
        organization.organizationShortName,
      );

      try {
        const distributionString =
          await this.emailGenerationService.generateDistributionString({
            emailTemplateId: EMAIL_TEMPLATES.INVITE_YOUR_FRIENDS,
            data: {
              studentName: userEntity?.firstName,
              onboardingUrl: `${frontendUrl}/${organization.organizationShortName}/sign-up/student`,
            },
          });

        emailEntity = await this.emailService.create(organization, {
          emailAddress: email,
          createdByUserId: user.id,
          emailTemplateId: EMAIL_TEMPLATES.INVITE_YOUR_FRIENDS,
          processed: false,
          processingDateTime: new Date(),
          eventId: event.id,
          distributionString: distributionString,
          notificationString: '',
          acknowledged: false,
          emailStatusId: EMAIL_STATUS.INVITE,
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
        await this.emailService.update(emailEntity.id, {
          processed: true,
          processingDateTime: new Date(),
        });
      } catch (error) {
        this.logger.error(`Failed to send invite email to ${email}:`, error);
      }
    }

    return { message: 'Invite emails sent successfully' };
  }

  @Get('send/:id')
  @ApiOperation({ summary: 'Send email' })
  @ApiResponse({
    status: 200,
    description: 'Email sent successfully',
  })
  async sendEmail(@Param('id') id: number) {
    const emailData = await this.emailGenerationService.generate(id);

    await this.emailProviderService.sendEmail(
      {
        name: 'Szymon',
        email: 'karmonek@gmail.com',
      },
      emailData.subject,
      emailData.body,
    );

    // Update email flags after successful send
    await this.emailService.update(id, {
      processed: true,
      processingDateTime: new Date(),
    });

    return { message: 'Email sent successfully' };
  }
}
