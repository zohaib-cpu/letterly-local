import { forwardRef, Module } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { NotificationsController } from './notifications.controller';
import { NotificationsGlobalController } from './notifications-global.controller';
import { EmailService } from '../emails/services/email.service';
import { EmailTemplate } from '../emails/entities/email-template.entity';
import { EmailStatus } from '../emails/entities/email-status.entity';
import { Email } from '../emails/entities/email.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { EmailModule } from '../emails/email.module';
import { UserModule } from '../user/user.module';
import { OrganizationsModule } from '../organizations/organization.module';
import { EventsModule } from '../events/events.module';
import { DefaultsModule } from '../defaults/defaults.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Email, EmailStatus, EmailTemplate]),
    EmailModule,
    forwardRef(() => UserModule),
    forwardRef(() => OrganizationsModule),
    forwardRef(() => EventsModule),
    ConfigModule,
    forwardRef(() => DefaultsModule),
  ],
  providers: [NotificationsService, EmailService],
  controllers: [NotificationsController, NotificationsGlobalController],
  exports: [NotificationsService],
})
export class NotificationsModule {}
