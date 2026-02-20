import { Module } from '@nestjs/common';
import { SearchService } from './search.service';
import { SearchController } from './search.controller';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from '../user/user.module';
import { OrganizationsModule } from '../organizations/organization.module';
import { LanguagesModule } from '../languages/languages.module';
import { AssignmentsModule } from '../assignments/assignment.module';
import { ClassesModule } from '../classes/classes.module';

@Module({
  imports: [
    UserModule,
    OrganizationsModule,
    LanguagesModule,
    ConfigModule,
    AssignmentsModule,
    ClassesModule,
  ],
  exports: [SearchService],
  providers: [SearchService],
  controllers: [SearchController],
})
export class SearchModule {}
