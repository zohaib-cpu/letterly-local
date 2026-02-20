import { forwardRef, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrganizationsModule } from 'src/organizations/organization.module';
import { CoursesController } from 'src/programs/controllers/courses.controller';
import { CoursesService } from 'src/programs/services/courses.service';
import { ProgramsController } from './controllers/programs.controller';
import { ClassCourse } from './entities/class-course.entity';
import { Course } from './entities/course.entity';
import { Program } from './entities/program.entity';
import { TutoringSubject } from './entities/tutoring-subject.entity';
import { ProgramsService } from './services/programs.service';
import { EnrollmentService } from './services/enrollment.service';
import { AssignmentsModule } from '../assignments/assignment.module';
import { ClassesModule } from '../classes/classes.module';
import { UserModule } from '../user/user.module';
import { AdminEnrollmentController } from './controllers/enrollment.controller';
import { LanguagesModule } from '../languages/languages.module';
import { ClassCourseService } from './services/class-course.service';
import { DocumentsModule } from '../documents/documents.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Course, TutoringSubject, ClassCourse, Program]),
    ConfigModule,
    forwardRef(() => OrganizationsModule),
    forwardRef(() => ClassesModule),
    forwardRef(() => AssignmentsModule),
    forwardRef(() => UserModule),
    forwardRef(() => LanguagesModule),
    forwardRef(() => DocumentsModule),
  ],
  providers: [
    ProgramsService,
    CoursesService,
    EnrollmentService,
    ClassCourseService,
  ],
  controllers: [
    ProgramsController,
    CoursesController,
    AdminEnrollmentController,
  ],
  exports: [
    CoursesService,
    ProgramsService,
    EnrollmentService,
    ClassCourseService,
    TypeOrmModule.forFeature([Course]),
  ],
})
export class ProgramsModule {}
