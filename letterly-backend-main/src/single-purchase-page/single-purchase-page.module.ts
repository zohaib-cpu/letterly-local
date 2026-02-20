import { forwardRef, Module } from '@nestjs/common';
import { SinglePurchasePageService } from './single-purchase-page.service';
import { SinglePurchasePageController } from './single-purchase-page.controller';
import { SspProgramsService } from './programs/programs.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Program } from 'src/programs/entities/program.entity';
import { Course } from '../programs/entities/course.entity';
import { SspCourseService } from './courses/course.service';
import { DocumentsModule } from '../documents/documents.module';
import { SspClassService } from './classes/classes.service';
import { Classes } from '../classes/entities/classes.entity';
import { SspEnrollmentsService } from './enrollments/enrollment.service';
import { ProgramsModule } from '../programs/programs.module';
import { OrganizationsModule } from '../organizations/organization.module';
import { UserModule } from '../user/user.module';
import { SppUsersService } from './users/users.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Program, Course, Classes]),
    forwardRef(() => OrganizationsModule),
    forwardRef(() => ProgramsModule),
    forwardRef(() => DocumentsModule),
    forwardRef(() => UserModule),
  ],
  providers: [
    SinglePurchasePageService,
    SspProgramsService,
    SspCourseService,
    SspClassService,
    SspEnrollmentsService,
    SppUsersService,
  ],
  controllers: [SinglePurchasePageController],
})
export class SinglePurchasePageModule {}
