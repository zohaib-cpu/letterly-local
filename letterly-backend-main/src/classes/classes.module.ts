import { forwardRef, Module } from '@nestjs/common';
import { ClassService } from './services/classes.service';
import { ClassController } from './controllers/classes.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Classes } from './entities/classes.entity';
import { ClassTopic } from './entities/class-topic.entity';
import { ClassType } from './entities/class-type.entity';
import { PublicationType } from './entities/publication-type.entity';
import { Topic } from './entities/topic.entity';
import { ConfigModule } from '@nestjs/config';
import { StudentClassStatus } from './entities/student-class-status.entity';
import { StudentLessonStatus } from './entities/student-lesson-status.entity';
import { StudentProgress } from './entities/student-progress.entity';
import { ClassTopicService } from './services/class-topic.service';
import { ClassTopicController } from './controllers/class-topic.controller';
import { PublicationTypeService } from './services/publication-type.service';
import { PublicationTypeController } from './controllers/publication-type.controller';
import { ClassTypeService } from './services/class-type.service';
import { OrganizationsModule } from '../organizations/organization.module';
import { TopicService } from './services/topic.service';
import { TopicController } from './controllers/topic.controller';
import { StudentLessonStatusService } from './services/student-lesson-status.service';
import { StudentClassStatusService } from './services/student-class-status.service';
import { LanguagesModule } from '../languages/languages.module';
import { UserModule } from '../user/user.module';
import { ClassContext } from './services/class-context.service';
import { ClassTopicContext } from './services/class-topic-context.service';
import { DocumentsModule } from '../documents/documents.module';
import { AssignmentsModule } from '../assignments/assignment.module';
import { StudentProgressService } from './services/student-progress.service';
import { ProgramsModule } from '../programs/programs.module';
import { GlobalClassesController } from './controllers/global-classes.controller';
import { GlobalClassTopicController } from './controllers/global-class-topic.controller';
import { WhetherClassCanBeCloned } from './validators/can-class-be-cloned.validator';
import { ClassClonerService } from './services/class-cloner.service';
import { MuxModule } from '../mux/mux.module';
import { UserSubscription } from '../user/entities/user-subscription.entity';
import { Course } from '../programs/entities/course.entity';
import { ClassCourse } from '../programs/entities/class-course.entity';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Classes,
      ClassTopic,
      ClassType,
      PublicationType,
      StudentClassStatus,
      Topic,
      StudentLessonStatus,
      StudentProgress,
      UserSubscription,
      Course,
      ClassCourse,
    ]),
    forwardRef(() => MuxModule),
    forwardRef(() => ProgramsModule),
    forwardRef(() => DocumentsModule),
    forwardRef(() => UserModule),
    forwardRef(() => OrganizationsModule),
    forwardRef(() => LanguagesModule),
    forwardRef(() => AssignmentsModule),
    ConfigModule,
  ],
  providers: [
    ClassService,
    ClassTopicService,
    PublicationTypeService,
    ClassTypeService,
    TopicService,
    StudentProgressService,
    ClassContext,
    ClassTopicContext,
    StudentLessonStatusService,
    StudentClassStatusService,
    WhetherClassCanBeCloned,
    ClassClonerService,
  ],
  controllers: [
    GlobalClassesController,
    GlobalClassTopicController,
    ClassController,
    ClassTopicController,
    PublicationTypeController,
    TopicController,
  ],
  exports: [
    ClassContext,
    ClassTopicContext,
    ClassService,
    ClassTopicService,
    ClassTypeService,
    PublicationTypeService,
    StudentProgressService,
    WhetherClassCanBeCloned,
    ClassClonerService,
  ],
})
export class ClassesModule {}
