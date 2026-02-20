import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { AwsS3Service } from '../../../aws/services/s3.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryRunner, SelectQueryBuilder, In } from 'typeorm';
import { Document } from '../../entities/document.entity';
import { UserDto } from '../../../user/dto/user.dto';
import { DocumentLink } from '../../entities/document-link.entity';
import { FileExtension } from '../../entities/file-extension.entity';
import { DocumentLinkStatus } from '../../entities/document-link-status.entity';
import { CreateExternalDocumentDto } from '../../dto/document/create-external-document.dto';
import { CreateUploadDocumentDto } from '../../dto/document/create-upload-document.dto';
import { generateRandomString } from '../../../helpers/string';
import { DocumentDto } from '../../dto/document/document.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { DOCUMENT_ACCESS_PERMISSION } from '../../constants/document-access-permission.constant';
import { UserContext } from '../../../user/services/user/user-context.service';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { plainToInstance } from 'class-transformer';
import { DOCUMENT_LINK_ID_TYPE } from '../../constants/document-link-id-type.constant';
import { DocumentLinkService } from '../document-link/document-link.service';
import { OrganizationService } from '../../../organizations/services/organization.service';
import { MuxService } from '../../../mux/mux.service';
import { DocumentTypeService } from '../document-type/document-type.service';
import { DOCUMENT_TYPE } from '../../constants/document-type.constant';
import Mux from '@mux/mux-node';
import { USER_TYPE } from '../../../user/constants/user-type.constant';
import { ConfigService } from '@nestjs/config';
import { StatusDto } from '../../../common/dto/status.dto';
import { DocumentAccessPermission } from '../../entities/document-access-permission.entity';
import { CreateDocumentLinkDto } from '../../dto/document-link/create-document-link.dto';
import { DocumentLinkDto } from '../../dto/document-link/document-link.dto';

@Injectable()
export class DocumentService {
  constructor(
    @InjectRepository(Document)
    private documentRepository: Repository<Document>,
    @InjectRepository(DocumentLink)
    private documentLinkRepository: Repository<DocumentLink>,
    @InjectRepository(DocumentLinkStatus)
    private documentLinkStatusRepository: Repository<DocumentLinkStatus>,
    @InjectRepository(FileExtension)
    private fileExtensionRepository: Repository<FileExtension>,
    private readonly s3Service: AwsS3Service,
    private readonly userContext: UserContext,
    private readonly documentLinkService: DocumentLinkService,
    @Inject(forwardRef(() => OrganizationService))
    private readonly organizationService: OrganizationService,
    private readonly documentTypeService: DocumentTypeService,
    private readonly muxService: MuxService,
    private readonly configService: ConfigService,
  ) {}

  async uploadInternalFile(
    organization: OrganizationDto,
    file: Express.Multer.File,
    createUploadDocumentDto: CreateUploadDocumentDto,
    accessPermission: DOCUMENT_ACCESS_PERMISSION,
    documentLinkIdType: number = DOCUMENT_LINK_ID_TYPE.OWNER,
    ownerId: number = null,
    userId?: number,
    queryRunner?: QueryRunner,
    userType?: number,
  ): Promise<DocumentDto> {
    let muxVideo = null;

    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.documentRepository.manager.connection.createQueryRunner('master');

      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      if (!file) {
        throw new BadRequestException('File is required');
      }

      const { documentTypeId } = await this.validateFileExtension(
        file,
        userType,
      );

      await this.validateFileSize(organization, file.size, documentTypeId);

      const documentPath = await this.uploadFileToS3(
        organization,
        file,
        createUploadDocumentDto.published,
      );

      // Wait for potential virus scan and file processing
      const maxRetries = 5;
      const retryDelay = 1200;
      const infectedMessage =
        'Provided file is infected and cannot be uploaded';

      await new Promise((resolve) => setTimeout(resolve, 1500));

      for (let i = 0; i < maxRetries; i++) {
        try {
          const isInfected = await this.s3Service.isInfected(
            documentPath,
            userId || this.userContext.getUser().id,
          );

          if (isInfected === true) {
            throw new BadRequestException(infectedMessage);
          } else if (isInfected === false) {
            break;
          }

          if (i === maxRetries - 1) {
            throw new InternalServerErrorException(
              'File processing timeout. The virus scan process did not complete within the expected time frame. Please try uploading the file again',
            );
          }

          await new Promise((resolve) => setTimeout(resolve, retryDelay));
        } catch (error) {
          await this.s3Service.deleteFile(documentPath);

          if (error.message === infectedMessage) {
            throw error;
          }

          if (i === maxRetries - 1) {
            throw error;
          }

          await new Promise((resolve) => setTimeout(resolve, retryDelay));
        }
      }

      if (Number(documentTypeId) === DOCUMENT_TYPE.MOVIE) {
        muxVideo = await this.muxService.uploadAsset(
          file,
          `owner-${documentLinkIdType}-${ownerId}`,
        );

        // Wait for the asset to be processed
        await new Promise((resolve) => setTimeout(resolve, 500));

        if (muxVideo) {
          const asset = await this.muxService.getAsset(muxVideo.asset_id);

          muxVideo.playbacks = asset.playback_ids;
          muxVideo.asset_id = asset.id;
        }
      }

      const document = await this.createAndSaveDocument(
        organization,
        queryRunner,
        createUploadDocumentDto,
        documentPath,
        file.mimetype,
        documentTypeId,
        accessPermission,
        createUploadDocumentDto.isDownloadable,
        muxVideo,
      );

      document.documentLinks = [];

      // Create document link for the user
      if (userId) {
        document.documentLinks.push(
          await this.documentLinkService.create(
            ownerId || userId || this.userContext.getUser().id,
            queryRunner,
            {
              documentId: document.id,
              documentLinkIdTypeId: documentLinkIdType,
              ownerId: ownerId || userId || this.userContext.getUser().id,
              title: document.title,
            },
          ),
        );
      }

      // Other document links
      if (
        accessPermission !== DOCUMENT_ACCESS_PERMISSION.PUBLIC &&
        Number(ownerId) !== Number(userId)
      ) {
        document.documentLinks.push(
          await this.documentLinkService.create(
            ownerId || this.userContext.getUser().id,
            queryRunner,
            {
              documentId: document.id,
              documentLinkIdTypeId: documentLinkIdType,
              ownerId: ownerId || this.userContext.getUser().id,
              title: document.title,
            },
          ),
        );
      }

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return await this.transformDocumentToDto(document);
    } catch (err) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw err;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async uploadExternalDocument(
    organization: OrganizationDto,
    createExternalDocumentDto: CreateExternalDocumentDto,
    ownerId: number,
    documentLinkIdTypeId: number = DOCUMENT_LINK_ID_TYPE.OWNER,
    userId?: number,
    queryRunner?: QueryRunner,
  ): Promise<DocumentDto> {
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.documentRepository.manager.connection.createQueryRunner('master');
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }
    try {
      this.validateExternalDocumentDto(createExternalDocumentDto);

      const document = this.documentRepository.create({
        ...createExternalDocumentDto,
        documentPath:
          createExternalDocumentDto.url || createExternalDocumentDto.videoUrl,
        organization: { id: organization.id },
        documentBucket: organization.documentBucket,
        documentType: { id: DOCUMENT_TYPE.URL },
        documentAccessPermission: {
          id: createExternalDocumentDto.documentAccessPermissionId,
        },
      });

      const savedDocument = await queryRunner.manager.save(Document, document);

      await this.documentLinkService.create(ownerId, queryRunner, {
        documentId: savedDocument.id,
        documentLinkIdTypeId: documentLinkIdTypeId,
        ownerId: ownerId,
        title: savedDocument.title,
      });

      // Owner of the document
      if (userId) {
        await this.documentLinkService.create(userId, queryRunner, {
          documentId: savedDocument.id,
          documentLinkIdTypeId: documentLinkIdTypeId,
          ownerId: userId,
          title: savedDocument.title,
        });
      }

      document.documentLinks = [];

      // Create document link for the user
      if (userId) {
        document.documentLinks.push(
          await this.documentLinkService.create(
            ownerId || userId || this.userContext.getUser().id,
            queryRunner,
            {
              documentId: document.id,
              documentLinkIdTypeId: documentLinkIdTypeId,
              ownerId: ownerId || userId || this.userContext.getUser().id,
              title: document.title,
            },
          ),
        );
      }

      // Other document links
      if (
        createExternalDocumentDto.documentAccessPermissionId !==
          DOCUMENT_ACCESS_PERMISSION.PUBLIC &&
        Number(ownerId) !== Number(userId)
      ) {
        document.documentLinks.push(
          await this.documentLinkService.create(ownerId, queryRunner, {
            documentId: document.id,
            documentLinkIdTypeId: documentLinkIdTypeId,
            ownerId: ownerId,
            title: document.title,
          }),
        );
      }

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return plainToInstance(DocumentDto, savedDocument, {
        excludeExtraneousValues: true,
      });
    } catch (err) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw err;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: PageOptionsDto,
  ): Promise<PageDto<DocumentDto>> {
    const queryBuilder = this.documentRepository
      .createQueryBuilder('document')
      .orderBy('document.createdAt', pageOptionsDto.order)
      .innerJoinAndSelect(`document.documentBucket`, 'documentBucket')
      .innerJoinAndSelect(`document.documentType`, 'documentType')
      .leftJoinAndSelect(`document.organization`, 'organization')
      .leftJoinAndSelect(
        `document.readingDifficultyLevel`,
        'readingDifficultyLevel',
      )
      .innerJoinAndSelect(
        `document.documentAccessPermission`,
        'documentAccessPermission',
      )
      .where('organization.id = :organizationId', {
        organizationId: organization.id,
      })
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const documents = await Promise.all(
      entities.map((entity) => this.transformDocumentToDto(entity)),
    );

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(DocumentDto, documents, pageMetaDto);
  }

  async findOne(
    organization: OrganizationDto,
    id: number,
  ): Promise<DocumentDto> {
    const document = await this.documentRepository.findOne({
      where: { id, organization: { id: organization.id } },
      relations: {
        organization: true,
        documentAccessPermission: true,
        documentType: true,
        documentLinks: true,
      },
    });

    if (!document) {
      throw new NotFoundException('Document not found');
    }

    return await this.transformDocumentToDto(document);
  }

  async repository(): Promise<Repository<Document>> {
    return this.documentRepository;
  }

  async findOneWithoutDto(
    organization: OrganizationDto,
    user: UserDto,
    id: number,
  ): Promise<Document> {
    const document = await this.documentRepository.findOne({
      where: { id, organization: { id: organization.id } },
      relations: {
        organization: true,
        documentAccessPermission: true,
        documentType: true,
        documentLinks: true,
      },
    });

    if (!document) {
      throw new NotFoundException('Document not found');
    }

    return document;
  }

  async getLinkIfExists(
    organization: OrganizationDto,
    user: UserDto,
    id: number,
  ): Promise<Document | null> {
    const document = await this.findOneWithoutDto(organization, user, id);

    if (document.url || document.videoUrl) {
      return document;
    }

    return null;
  }

  validateFileContent(file?: Express.Multer.File, url?: string): void {
    if (!file && !url) {
      throw new BadRequestException('Either a file or a URL must be provided');
    }
  }

  async validateFileExtension(
    file: Express.Multer.File,
    userType?: number,
  ): Promise<{ extension: string; documentTypeId: number }> {
    const user = this.userContext.getUser();
    const fileExtension =
      await this.documentTypeService.getExtensionOfFile(file);

    const validExtension = await this.fileExtensionRepository.findOne({
      where: {
        fileExtension: fileExtension.extension,
        documentType: { id: fileExtension.documentTypeId },
        userType: { id: userType || user.userType },
      },
    });

    if (!validExtension) {
      throw new BadRequestException(
        'Invalid file extension for the selected document type',
      );
    }

    return fileExtension;
  }

  async validateFileSize(
    organization: OrganizationDto,
    fileSize: number,
    documentTypeId: number,
  ): Promise<boolean> {
    const documentSize = organization.documentMaxFileSize || 200000000;
    const videoSize = organization.videoMaxFileSize || 10737418240;

    if (Number(documentTypeId) === DOCUMENT_TYPE.MOVIE) {
      if (fileSize > videoSize) {
        throw new BadRequestException(
          `Video file size (${fileSize}) is too large (max ${videoSize} bytes)`,
        );
      }
    } else {
      if (fileSize > documentSize) {
        throw new BadRequestException(
          `Document file size (${fileSize}) is too large (max ${documentSize} bytes)`,
        );
      }
    }

    return true;
  }

  private async uploadFileToS3(
    organization: OrganizationDto,
    file: Express.Multer.File,
    published: boolean,
  ): Promise<string> {
    const key = `${organization.documentBucket.bucketId}/${generateRandomString(5)}-${file.originalname}`;

    await this.s3Service.uploadFile(key, file.buffer, file.mimetype, published);

    return key;
  }

  private async createAndSaveDocument(
    organization: OrganizationDto,
    queryRunner: QueryRunner,
    createUploadDocumentDto: CreateUploadDocumentDto,
    documentPath: string,
    documentMimeType: string,
    documentType: number,
    accessPermission: DOCUMENT_ACCESS_PERMISSION,
    isDownloadable: boolean = true,
    muxVideo?: Mux.Video.Upload & { playbacks: any; asset_id: string },
  ): Promise<Document> {
    try {
      const document = this.documentRepository.create({
        ...createUploadDocumentDto,
        documentPath,
        documentMimeType,
        documentBucket: organization.documentBucket,
        organization,
        documentType: { id: documentType },
        documentAccessPermission: { id: accessPermission },
        isDownloadable,
        ...(muxVideo
          ? {
              videoId: muxVideo?.playbacks[0]?.id,
              videoAssetId: muxVideo?.asset_id,
            }
          : {}),
      });

      const savedDocument = await queryRunner.manager.save(Document, document);

      return savedDocument;
    } catch (error) {
      throw error;
    }
  }

  private validateExternalDocumentDto(
    createExternalDocumentDto: CreateExternalDocumentDto,
  ): void {
    if (!createExternalDocumentDto.url && !createExternalDocumentDto.videoUrl) {
      throw new BadRequestException('Missing URL or Video URL');
    }

    if (createExternalDocumentDto.url && createExternalDocumentDto.videoUrl) {
      throw new BadRequestException(
        'Use URL or Video URL, both params are not allowed',
      );
    }
  }

  async getDocumentFromS3(id: number): Promise<{
    file: Buffer;
    type: string;
    contentDisposition: string;
    mimeType: string;
  }> {
    const document = await this.documentRepository.findOne({
      where: { id },
      relations: {
        documentType: true,
      },
    });

    if (!document) {
      throw new NotFoundException('Document not found (#1)');
    }

    const file = await this.s3Service.getFile(document.documentPath);

    return {
      file,
      type: document.documentType.documentTypeName,
      mimeType: document.documentMimeType,
      contentDisposition: `${document.documentType.contentDisposition}; ${
        document.documentType.contentDisposition !== 'inline'
          ? `filename="${document.documentPath.split('/').pop()}"`
          : ''
      }`,
    };
  }

  async transformDocumentToDto(document: Document): Promise<DocumentDto> {
    let muxVideo = null;

    if (
      document.documentLinks &&
      document.documentLinks.length > 0 &&
      document.documentLinks[0].title
    ) {
      document.title = document.documentLinks[0].title;
    }

    if (document.videoId) {
      const keys = await this.organizationService.getSigningKeys(
        document.organization.id,
      );

      muxVideo = await this.muxService.getSigningKey(
        keys.keyId,
        keys.keySecret,
        document.videoId,
      );
    }

    return plainToInstance(
      DocumentDto,
      {
        ...document,
        documentUrl: this.generateFileUrl(document),
        ...(document.videoId && {
          muxVideo: {
            id: document.videoId,
            ...muxVideo,
          },
        }),
      },
      {
        excludeExtraneousValues: true,
      },
    );
  }

  private generateFileUrl(document: Document): string {
    if (document.organization && document.id) {
      if (
        document.documentAccessPermission.id ==
        DOCUMENT_ACCESS_PERMISSION.PUBLIC
      ) {
        return `${document.organization.organizationShortName}/documents/direct/${document.id}`;
      } else {
        if (document.documentLinks && document.documentLinks.length > 0) {
          return `${document.organization.organizationShortName}/documents/link/${document.documentLinks[0].id}`;
        }
      }
    }

    return null;
  }

  // Functions related to the document lists
  async getQueryBuilderForDocuments(
    ownerId: number,
    documentLinkIdType: number,
    organizationId: number,
  ): Promise<SelectQueryBuilder<Document>> {
    const queryBuilder = this.documentRepository
      .createQueryBuilder('document')
      .leftJoinAndSelect('document.organization', 'organization')
      .innerJoinAndSelect('document.documentType', 'documentType')
      .innerJoinAndSelect(
        'document.documentAccessPermission',
        'documentAccessPermission',
      )
      .innerJoinAndSelect(
        'document.documentLinks',
        'documentLink',
        'documentLink.ownerId = :ownerId AND documentLink.documentLinkIdType = :documentLinkIdType',
        { ownerId, documentLinkIdType },
      );

    queryBuilder.andWhere('document.organizationId = :organizationId', {
      organizationId,
    });

    queryBuilder.orderBy('document.order', 'ASC');
    queryBuilder.addOrderBy('document.createdAt', 'ASC');

    return queryBuilder;
  }

  async getDocumentPublicUrl(documentId: number): Promise<string> {
    const document = await this.documentRepository.findOne({
      where: { id: documentId },
      relations: ['organization'],
    });

    if (!document) {
      throw new NotFoundException(`Document with ID "${documentId}" not found`);
    }

    if (!document.documentPath) {
      throw new BadRequestException('Document path is not available');
    }

    const bucketName = this.configService.get('AWS_S3_BUCKET');

    return `https://${bucketName}.s3.us-east-1.amazonaws.com/${document.documentPath}`;
  }

  async getDocumentsForClass(
    organization: OrganizationDto,
    classId: number,
    userTypeFilter?: number,
  ): Promise<DocumentDto[]> {
    const queryBuilder = await this.getQueryBuilderForDocuments(
      classId,
      DOCUMENT_LINK_ID_TYPE.CLASS,
      organization.id,
    );

    if (userTypeFilter) {
      this.filterDocumentsByUserType(queryBuilder, userTypeFilter);
    }

    const documents = await queryBuilder.getMany();

    return Promise.all(
      documents.map((document) => this.transformDocumentToDto(document)),
    );
  }

  async getDocumentsForClassTopic(
    organization: OrganizationDto,
    classTopicId: number,
    userTypeFilter?: number,
  ): Promise<DocumentDto[]> {
    const queryBuilder = await this.getQueryBuilderForDocuments(
      classTopicId,
      DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
      organization.id,
    );

    if (userTypeFilter) {
      this.filterDocumentsByUserType(queryBuilder, userTypeFilter);
    }

    const documents = await queryBuilder.getMany();

    return Promise.all(
      documents.map((document) => this.transformDocumentToDto(document)),
    );
  }

  async getDocumentsForAssignment(
    organization: OrganizationDto,
    assignmentId: number,
    userTypeFilter?: number,
  ): Promise<DocumentDto[]> {
    const queryBuilder = await this.getQueryBuilderForDocuments(
      assignmentId,
      DOCUMENT_LINK_ID_TYPE.ASSIGNMENT,
      organization.id,
    );

    if (userTypeFilter) {
      this.filterDocumentsByUserType(queryBuilder, userTypeFilter);
    }

    const documents = await queryBuilder.getMany();

    return Promise.all(
      documents.map((document) => this.transformDocumentToDto(document)),
    );
  }

  private filterDocumentsByUserType(
    queryBuilder: SelectQueryBuilder<Document>,
    userTypeFilter: number,
  ): void {
    if (
      Number(userTypeFilter) === USER_TYPE.COACH ||
      Number(userTypeFilter) === USER_TYPE.MASTER_COACH ||
      Number(userTypeFilter) === USER_TYPE.ADMINISTRATOR ||
      Number(userTypeFilter) === USER_TYPE.SUPER_ADMINISTRATOR ||
      Number(userTypeFilter) === USER_TYPE.LETTERLY_ADMINISTRATOR
    ) {
      queryBuilder.andWhere(
        'documentAccessPermission.id = :permissionCoachId OR documentAccessPermission.id = :permissionStudentId',
        {
          permissionCoachId: DOCUMENT_ACCESS_PERMISSION.COACH,
          permissionStudentId: DOCUMENT_ACCESS_PERMISSION.STUDENT,
        },
      );
    } else {
      queryBuilder.andWhere(
        'documentAccessPermission.id = :permissionStudentId',
        {
          permissionStudentId: DOCUMENT_ACCESS_PERMISSION.STUDENT,
        },
      );
    }
  }

  async getDocumentsForSubmission(
    organization: OrganizationDto,
    submissionId: number,
    documentLinkIdType: DOCUMENT_LINK_ID_TYPE,
  ): Promise<DocumentDto[]> {
    const queryBuilder = await this.getQueryBuilderForDocuments(
      submissionId,
      documentLinkIdType,
      organization.id,
    );

    const documents = await queryBuilder.getMany();

    return Promise.all(
      documents.map((document) => this.transformDocumentToDto(document)),
    );
  }

  async getDocumentIdForSubmission(
    submissionId: number,
  ): Promise<number | null> {
    const documentLink = await this.documentLinkRepository.findOne({
      select: {
        document: {
          id: true,
        },
      },
      relations: {
        document: true,
      },
      where: {
        ownerId: submissionId,
        documentLinkIdType: {
          id: In([
            DOCUMENT_LINK_ID_TYPE.SUBMISSION_DRAFT,
            DOCUMENT_LINK_ID_TYPE.SUBMISSION_FEEDBACK,
          ]),
        },
      },
    });

    if (!documentLink) {
      return null;
    }

    return documentLink.document.id;
  }

  async canBeRemoved(
    ownerId: number,
    documentLinkIdType: number,
    documentId: number,
  ): Promise<boolean> {
    const documentLink = await this.documentLinkRepository.exists({
      where: {
        document: { id: documentId },
        documentLinkIdType: { id: documentLinkIdType },
        ownerId,
      },
    });

    return !!documentLink;
  }

  async canBeUpdated(
    ownerId: number,
    documentLinkIdType: number,
    documentId: number,
  ): Promise<boolean> {
    const documentLink = await this.documentLinkRepository.exists({
      where: {
        document: { id: documentId },
        documentLinkIdType: { id: documentLinkIdType },
        ownerId,
      },
    });

    return !!documentLink;
  }

  /**
   * WARNING: This action is irreversible and do not validate privileges
   * Remove document from S3 and Mux if it exists
   * @param id Document ID
   */
  async removeDocument(id: number, queryRunner?: QueryRunner): Promise<void> {
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.documentRepository.manager.connection.createQueryRunner('master');
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    const document = await this.documentRepository.findOne({
      where: { id },
      relations: ['documentType'],
    });

    if (!document) {
      throw new NotFoundException('Document not found');
    }

    try {
      // LA-933 - get all links related to this document to determine physical deletion behavior
      const documentLinks = await queryRunner.manager.find(DocumentLink, {
        where: { document: { id } },
        take: 3,
      });

      await queryRunner.manager.softDelete(Document, { id });

      const linkCount = documentLinks.length;

      if (linkCount === 1) {
        await queryRunner.manager.softDelete(DocumentLink, {
          document: { id },
        });
      }

      // Only perform physical deletion if there are 0 or 1 links
      // If more than 1 link exists, skip physical deletion
      const shouldDeletePhysically = linkCount <= 1;

      if (shouldDeletePhysically) {
        switch (Number(document.documentType.id)) {
          case DOCUMENT_TYPE.MOVIE:
            if (document.videoId) {
              await this.muxService.removeAsset(document.videoAssetId);
            }
            await this.s3Service.deleteFile(document.documentPath);
            break;
          case DOCUMENT_TYPE.URL:
            break;
          default:
            await this.s3Service.deleteFile(document.documentPath);
            break;
        }
      }

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return;
    } catch (err) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw err;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async reorderDocuments(
    organization: OrganizationDto,
    ownerId: number,
    ownerType: number,
    reorderFiles: Record<number, number>,
    queryRunner?: QueryRunner,
  ): Promise<void> {
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.documentRepository.manager.connection.createQueryRunner('master');
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      for await (const [fileId, order] of Object.entries(reorderFiles)) {
        if (await this.canBeUpdated(ownerId, ownerType, +fileId)) {
          await queryRunner.manager.update(
            Document,
            { id: +fileId },
            { order: order },
          );
        }
      }

      return;
    } catch (err) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw err;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async createMultipartDocument(
    organization: OrganizationDto,
    data: {
      fileKey: string;
      fileName: string;
      fileLocation: string;
      documentTypeId: number;
      contentType: string;
    },
    queryRunner?: QueryRunner,
  ): Promise<Document> {
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.documentRepository.manager.connection.createQueryRunner('master');
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      const document = this.documentRepository.create({
        organization: { id: organization.id },
        documentBucket: organization.documentBucket,
        documentType: { id: data.documentTypeId },
        documentAccessPermission: { id: DOCUMENT_ACCESS_PERMISSION.COACH },
        documentPath: data.fileKey,
        url: data.fileLocation,
        published: true,
        publishedAt: new Date(),
        title: data.fileName,
        documentMimeType: data.contentType,
      });

      await queryRunner.manager.save(Document, document);

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return document;
    } catch (err) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw err;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async linkDocument(
    organization: OrganizationDto,
    classId: number,
    documentId: number,
    documentLinkIdType: number,
    isDownloadable?: boolean,
    documentAccessPermissionId?: DOCUMENT_ACCESS_PERMISSION,
  ): Promise<StatusDto> {
    const document = await this.documentRepository.findOne({
      where: { id: documentId },
      relations: ['documentAccessPermission'],
    });

    if (!document) {
      throw new NotFoundException('Document not found');
    }

    const documentLink = this.documentLinkRepository.create({
      document: { id: documentId },
      documentLinkIdType: { id: documentLinkIdType },
      ownerId: classId,
      title: document.title,
    });

    if (isDownloadable !== undefined) {
      document.isDownloadable = isDownloadable;
    }

    if (documentAccessPermissionId !== undefined) {
      document.documentAccessPermission = {
        id: documentAccessPermissionId,
      } as DocumentAccessPermission;
    }

    if (
      documentAccessPermissionId !== undefined ||
      isDownloadable !== undefined
    ) {
      await this.documentRepository.save(document);
    }

    await this.documentLinkRepository.save(documentLink);

    return {
      status: true,
      details: {
        message: 'Document linked to class',
      },
    };
  }

  // Just proxy functions to avoid circular dependency
  async findAllDocumentLinksByOwner(
    search: {
      documentId?: number;
      documentLinkIdType?: number;
      ownerId?: number;
    },
    isDto: boolean = true,
  ): Promise<DocumentLink[] | DocumentLinkDto[]> {
    return await this.documentLinkService.findAllByOwner(search, isDto);
  }
  async createDocumentLink(
    ownerId: number,
    queryRunner: QueryRunner,
    createDocumentLinkDto: CreateDocumentLinkDto,
  ): Promise<DocumentLink> {
    return await this.documentLinkService.create(
      ownerId,
      queryRunner,
      createDocumentLinkDto,
    );
  }
}
