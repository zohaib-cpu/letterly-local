import { TypeOrmModule } from '@nestjs/typeorm';
import { forwardRef, Module } from '@nestjs/common';
import { EmailService } from './services/email.service';
import { ConfigModule } from '@nestjs/config';
import { Email } from './entities/email.entity';
import { EmailStatus } from './entities/email-status.entity';
import { EmailTemplate } from './entities/email-template.entity';
import { EmailProviderService } from './services/email-provider.service';
import { EmailController } from './email.controller';
import { OrganizationsModule } from '../organizations/organization.module';
import { EmailGenerationService } from './services/email-generation.service';
import { EmailProcessingService } from './services/email-processing.service';
import { UserModule } from '../user/user.module';
import { EventsModule } from '../events/events.module';
import { DefaultsModule } from '../defaults/defaults.module';
@Module({
  imports: [
    TypeOrmModule.forFeature([Email, EmailStatus, EmailTemplate]),
    ConfigModule,
    forwardRef(() => OrganizationsModule),
    forwardRef(() => UserModule),
    forwardRef(() => EventsModule),
    forwardRef(() => DefaultsModule),
  ],
  providers: [
    EmailService,
    EmailProviderService,
    EmailGenerationService,
    EmailProcessingService,
  ],
  controllers: [EmailController],
  exports: [EmailService, EmailProviderService, EmailGenerationService],
})
export class EmailModule {}
