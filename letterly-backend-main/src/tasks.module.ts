import { SentryModule } from '@sentry/nestjs/setup';
import typeorm from './config/typeorm';
import sendgrid from './config/sendgrid';
import { Module } from '@nestjs/common';
import { OrganizationsModule } from './organizations/organization.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ProgramsModule } from './programs/programs.module';
import { AssignmentsModule } from './assignments/assignment.module';
import { ClassesModule } from './classes/classes.module';
import { CommonModule } from './common/common.module';
import { DocumentsModule } from './documents/documents.module';
import { EventsModule } from './events/events.module';
import { EmailModule } from './emails/email.module';
import { StatisticsModule } from './statistics/statistics.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { LanguagesModule } from './languages/languages.module';
import { AwsModule } from './aws/aws.module';
import aws from './config/aws';
import app from './config/app';
import openai from './config/open-ai';
import { CacheModule } from '@nestjs/cache-manager';
import { ScheduledTasksModule } from './scheduled-tasks/scheduled-tasks.module';
import { ScheduleModule } from '@nestjs/schedule';
import { AIModule } from './ai/ai.module';
import mux from './config/mux';
import honeypot from './config/honeypot';
import { MaintenanceModule } from './maintenance/maintenance.module';
import { DefaultsModule } from './defaults/defaults.module';
import { SentryDebugModule } from './sentry/sentry.module';
@Module({
  imports: [
    SentryModule.forRoot(),
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({
      load: [typeorm, aws, app, sendgrid, openai, mux, honeypot],
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) =>
        configService.get('typeorm'),
    }),
    EventEmitterModule.forRoot(),
    CommonModule,
    OrganizationsModule,
    AuthModule,
    UserModule,
    ProgramsModule,
    AssignmentsModule,
    ClassesModule,
    DocumentsModule,
    EventsModule,
    EmailModule,
    StatisticsModule,
    LanguagesModule,
    AwsModule,
    CacheModule.register({ isGlobal: true }),
    ScheduledTasksModule,
    AIModule,
    MaintenanceModule,
    DefaultsModule,
    SentryDebugModule,
  ],
})
export class TasksModule {}
