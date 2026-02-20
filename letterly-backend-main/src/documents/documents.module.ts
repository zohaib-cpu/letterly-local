import { TypeOrmModule } from '@nestjs/typeorm';
import { forwardRef, Module } from '@nestjs/common';
import { DocumentService } from './services/document/document.service';
import { DocumentsController } from './controllers/document/documents.controller';
import { ConfigModule } from '@nestjs/config';
import { Document } from './entities/document.entity';
import { DocumentAccessPermission } from './entities/document-access-permission.entity';
import { DocumentBucket } from './entities/document-bucket.entity';
import { DocumentLinkIdType } from './entities/document-link-id-type.entity';
import { DocumentLinkStatus } from './entities/document-link-status.entity';
import { DocumentLinkStatusType } from './entities/document-link-status-type.entity';
import { DocumentLink } from './entities/document-link.entity';
import { DocumentType } from './entities/document-type.entity';
import { DocumentLikeSummary } from './entities/document-like-summary.entity';
import { DocumentTypeService } from './services/document-type/document-type.service';
import { DocumentTypeController } from './controllers/document-type/document-type.controller';
import { DocumentLinkStatusTypeService } from './services/document-link-status-type/document-link-status-type.service';
import { DocumentLinkStatusTypeController } from './controllers/document-link-status-type/document-link-status-type.controller';
import { DocumentAccessPermissionService } from './services/document-access-permission/document-access-permission.service';
import { DocumentAccessPermissionController } from './controllers/document-access-permission/document-access-permission.controller';
import { DocumentBucketService } from './services/document-bucket/document-bucket.service';
import { DocumentBucketListener } from './listeners/document-bucket-created.listener';
import { LanguagesModule } from '../languages/languages.module';
import { AwsModule } from '../aws/aws.module';
import { FileExtension } from './entities/file-extension.entity';
import { OrganizationsModule } from '../organizations/organization.module';
import { UserModule } from '../user/user.module';
import { OrganizationContext } from '../organizations/services/organization-context.service';
import { DocumentLinkService } from './services/document-link/document-link.service';
import { DocumentLinkStatusService } from './services/document-link-status/document-link-status.service';
import { ClassesModule } from '../classes/classes.module';
import { AssignmentsModule } from '../assignments/assignment.module';
import { DocumentVideoService } from './services/document-video/document-video.service';
import { DocumentVideo } from './entities/document-video.entity';
import { MuxModule } from '../mux/mux.module';
import { DocumentPublishService } from './services/document-publish/document-publish.service';
import { DocumentTagService } from './services/document-tag/document-tag.service';
import { DocumentsPublishController } from './controllers/document-publish/documents-publish.controller';
import { HttpModule } from '@nestjs/axios';
import { DocumentTag } from './entities/document-tag.entity';
import { DocumentsLikeController } from './controllers/document-like/documents-like.controller';
import { DocumentLikeService } from './services/document-like/document-like.service';
import { DocumentTagController } from './controllers/document-tag/document-tag.controller';
import { DocumentTagType } from './entities/document-tag-type.entity';
import { DocumentTagValue } from './entities/document-tag-value.entity';
import { DocumentTagTypeService } from './services/document-tag-type/document-tag-type.service';
import { DocumentTagFieldType } from './entities/document-tag-field-type.entity';
import { DocumentTagFieldTypeService } from './services/document-tag-field-type/document-tag-field-type.service';
import { DocumentTagAttributeDataTypeService } from './services/document-tag-attribute-data-type/document-tag-attribute-data-type.service';
import { DocumentTagKeywordType } from './entities/document-tag-keyword-type.entity';
import { DocumentTagKeywordTypeService } from './services/document-tag-keyword-type/document-tag-keyword-type.service';
import { DocumentTagTypeScope } from './entities/document-tag-type-scope.entity';
import { DocumentTagTypeScopeService } from './services/document-tag-type-scope/document-tag-type-scope.service';
import { DocumentMultipartService } from './services/document/document-multipart.service';
import { DocumentMultipartController } from './controllers/document/document-multipart.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Document,
      DocumentAccessPermission,
      DocumentLink,
      DocumentLinkIdType,
      DocumentLinkStatus,
      DocumentLinkStatusType,
      DocumentTag,
      DocumentTagType,
      DocumentTagValue,
      DocumentLikeSummary,
      DocumentType,
      DocumentBucket,
      FileExtension,
      DocumentVideo,
      DocumentTagFieldType,
      DocumentTagKeywordType,
      DocumentTagTypeScope,
    ]),
    LanguagesModule,
    ConfigModule,
    AwsModule,
    forwardRef(() => MuxModule),
    forwardRef(() => AssignmentsModule),
    forwardRef(() => ClassesModule),
    forwardRef(() => UserModule),
    forwardRef(() => OrganizationsModule),
    HttpModule,
  ],
  providers: [
    OrganizationContext,
    DocumentService,
    DocumentTypeService,
    DocumentLinkStatusTypeService,
    DocumentAccessPermissionService,
    DocumentBucketService,
    DocumentBucketListener,
    DocumentLinkStatusService,
    DocumentLinkService,
    DocumentVideoService,
    DocumentPublishService,
    DocumentTagService,
    DocumentLikeService,
    DocumentTagTypeService,
    DocumentTagFieldTypeService,
    DocumentTagAttributeDataTypeService,
    DocumentTagKeywordTypeService,
    DocumentTagTypeScopeService,
    DocumentMultipartService,
  ],
  controllers: [
    DocumentsController,
    DocumentTypeController,
    DocumentLinkStatusTypeController,
    DocumentAccessPermissionController,
    DocumentsPublishController,
    DocumentsLikeController,
    DocumentTagController,
    DocumentMultipartController,
  ],
  exports: [
    DocumentTypeService,
    DocumentBucketService,
    DocumentService,
    DocumentVideoService,
    DocumentTagService,
    DocumentPublishService,
    DocumentTagTypeService,
    DocumentMultipartService,
    DocumentLinkService,
  ],
})
export class DocumentsModule {}
