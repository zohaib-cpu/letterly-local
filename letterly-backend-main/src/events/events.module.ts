import { TypeOrmModule } from '@nestjs/typeorm';
import { forwardRef, Module } from '@nestjs/common';
import { EventsController } from './events.controller';
import { EventsService } from './services/events.service';
import { EventProcessingService } from './services/event-processing.service';
import { ConfigModule } from '@nestjs/config';
import { EventActionType } from './entities/event-action-type.entity';
import { Event } from './entities/event.entity';
import { EventRecordType } from './entities/event-record-type.entity';
import { OrganizationContext } from '../organizations/services/organization-context.service';
import { OrganizationsModule } from '../organizations/organization.module';
import { EmailModule } from '../emails/email.module';
import { AssignmentsModule } from '../assignments/assignment.module';
import { UserModule } from '../user/user.module';
import { User } from '../user/entities/user.entity';
import { AssignmentStatus } from '../assignments/entities/assignment-status.entity';
import { EventRecordTypeService } from './services/event-record-types.service';
import { DefaultsModule } from '../defaults/defaults.module';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Event,
      EventActionType,
      EventRecordType,
      User,
      AssignmentStatus,
    ]),
    ConfigModule,
    forwardRef(() => OrganizationsModule),
    forwardRef(() => EmailModule),
    forwardRef(() => AssignmentsModule),
    forwardRef(() => UserModule),
    forwardRef(() => DefaultsModule),
  ],
  controllers: [EventsController],
  providers: [
    OrganizationContext,
    EventsService,
    EventProcessingService,
    EventRecordTypeService,
  ],
  exports: [EventsService, EventProcessingService, EventRecordTypeService],
})
export class EventsModule {}
