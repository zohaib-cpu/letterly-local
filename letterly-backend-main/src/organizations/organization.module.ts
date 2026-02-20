import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Organization } from './entities/organization.entity';
import { OrganizationCategory } from './entities/organization-category.entity';
import { OrganizationTypeExists } from './validators/organization-type-exists.validator';
import { ConfigModule } from '@nestjs/config';
import { Configuration } from './entities/configuration.entity';
import { OrganizationController } from './controllers/organization.controller';
import { OrganizationService } from './services/organization.service';
import { OrganizationCategoryService } from './services/organization-category.service';
import { OrganizationCategoryController } from './controllers/organization-category.controller';
import { OrganizationRubricNamesController } from './controllers/organization-rubric-names.controller';
import { ConfigurationController } from './controllers/configuration.controller';
import { ConfigurationGlobalController } from './controllers/configuration-global.controller';
import { ConfigurationService } from './services/configuration.service';
import { MuxController } from './controllers/mux.controller';
import { DocumentsModule } from '../documents/documents.module';
import { LanguagesModule } from '../languages/languages.module';
import { OrganizationContext } from './services/organization-context.service';
import { MuxModule } from '../mux/mux.module';
import { WhetherOrganizationCanBeCloned } from './validators/can-organization-be-cloned.validator';
import { ProgramsModule } from '../programs/programs.module';
import { OrganizationClonerService } from './services/organization-cloner.service';
import { UserModule } from '../user/user.module';
import { AssignmentsModule } from '../assignments/assignment.module';
import { DefaultsModule } from '../defaults/defaults.module';
import { RobotsController } from './controllers/robots.controller';
import { RobotsService } from './services/robots.service';
@Module({
  imports: [
    TypeOrmModule.forFeature([
      Configuration,
      Organization,
      OrganizationCategory,
    ]),
    forwardRef(() => MuxModule),
    forwardRef(() => DocumentsModule),
    forwardRef(() => ProgramsModule),
    forwardRef(() => UserModule),
    forwardRef(() => AssignmentsModule),
    forwardRef(() => DefaultsModule),
    LanguagesModule,
    ConfigModule,
  ],
  controllers: [
    OrganizationController,
    OrganizationCategoryController,
    OrganizationRubricNamesController,
    ConfigurationController,
    ConfigurationGlobalController,
    RobotsController,
    MuxController,
  ],
  providers: [
    OrganizationService,
    OrganizationCategoryService,
    ConfigurationService,
    OrganizationTypeExists,
    OrganizationContext,
    WhetherOrganizationCanBeCloned,
    OrganizationClonerService,
    RobotsService,
  ],
  exports: [
    OrganizationService,
    OrganizationContext,
    WhetherOrganizationCanBeCloned,
  ],
})
export class OrganizationsModule {}
