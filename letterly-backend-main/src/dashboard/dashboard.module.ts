import { forwardRef, Module } from '@nestjs/common';
import { CoachService } from './services/coach.service';
import { StudentService } from './services/student.service';
import { StudentController } from './controllers/student.controller';
import { CoachController } from './controllers/coach.controller';
import { ConfigModule } from '@nestjs/config';
import { LanguagesModule } from '../languages/languages.module';
import { OrganizationsModule } from '../organizations/organization.module';
import { UserModule } from '../user/user.module';
import { AssignmentsModule } from '../assignments/assignment.module';
import { ClassesModule } from '../classes/classes.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { StatisticsModule } from '../statistics/statistics.module';
import { EventsModule } from '../events/events.module';
import { AdministratorService } from './services/administrator.service';
import { LetterlyAdministratorController } from './controllers/letterly-administrator.controller';
import { AdministratorController } from './controllers/administrator.controller';
import { ProgramsModule } from '../programs/programs.module';
import { CacheModule } from '../cache/cache.module';
@Module({
  imports: [
    forwardRef(() => StatisticsModule),
    forwardRef(() => NotificationsModule),
    forwardRef(() => ClassesModule),
    forwardRef(() => AssignmentsModule),
    forwardRef(() => UserModule),
    forwardRef(() => ProgramsModule),
    forwardRef(() => OrganizationsModule),
    forwardRef(() => LanguagesModule),
    forwardRef(() => EventsModule),
    ConfigModule,
    CacheModule,
  ],
  controllers: [
    StudentController,
    CoachController,
    AdministratorController,
    LetterlyAdministratorController,
  ],
  providers: [CoachService, StudentService, AdministratorService],
})
export class DashboardModule {}
