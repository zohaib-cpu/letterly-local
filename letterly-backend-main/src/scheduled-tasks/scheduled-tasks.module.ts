import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Organization } from 'src/organizations/entities/organization.entity';
import { StatisticTrendsService } from 'src/scheduled-tasks/services/statistic-trends.service';
import { StatisticsModule } from 'src/statistics/statistics.module';
import { User } from 'src/user/entities/user.entity';
import { Event } from '../events/entities/event.entity';
import { AIModule } from '../ai/ai.module';
import { AssignmentsModule } from '../assignments/assignment.module';
import { EventsModule } from '../events/events.module';
import { OrganizationsModule } from '../organizations/organization.module';
import { ReminderService } from './services/reminder.service';
import { SubmissionFeedbackService } from './services/submission-feedback.service';
import { EmailCronService } from './services/email-cron.service';
import { Document } from '../documents/entities/document.entity';
import { DocumentsModule } from '../documents/documents.module';
import { Configuration } from '../organizations/entities/configuration.entity';
import { SubmissionFeedbackTimeoutService } from './services/submission-feedback-timeout.service';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Organization,
      Event,
      Document,
      Configuration,
    ]),
    EventsModule,
    AIModule,
    DocumentsModule,
    forwardRef(() => OrganizationsModule),
    forwardRef(() => AssignmentsModule),
    forwardRef(() => StatisticsModule),
  ],
  providers: [
    ReminderService,
    EmailCronService,
    SubmissionFeedbackService,
    SubmissionFeedbackTimeoutService,
    StatisticTrendsService,
  ],
  exports: [
    ReminderService,
    EmailCronService,
    SubmissionFeedbackService,
    SubmissionFeedbackTimeoutService,
    StatisticTrendsService,
  ],
})
export class ScheduledTasksModule {}
