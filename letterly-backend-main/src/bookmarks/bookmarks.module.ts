import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookmarkService } from './services/bookmark.service';
import { BookmarkController } from './controllers/bookmark.controller';
import { ConfigModule } from '@nestjs/config';
import { Bookmark } from './entities/bookmark.entity';
import { UserModule } from '../user/user.module';
import { UserContext } from '../user/services/user/user-context.service';
import { OrganizationsModule } from '../organizations/organization.module';
import { BookmarkType } from './entities/bookmark-type.entity';
import { BookmarkTypeService } from './services/bookmark-type.service';
import { LanguagesModule } from '../languages/languages.module';
import { AssignmentsModule } from '../assignments/assignment.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Bookmark, BookmarkType]),
    forwardRef(() => AssignmentsModule),
    forwardRef(() => UserModule),
    forwardRef(() => LanguagesModule),
    forwardRef(() => OrganizationsModule),
    ConfigModule,
  ],
  providers: [BookmarkTypeService, BookmarkService, UserContext],
  controllers: [BookmarkController],
  exports: [BookmarkTypeService, BookmarkService],
})
export class BookmarksModule {}
