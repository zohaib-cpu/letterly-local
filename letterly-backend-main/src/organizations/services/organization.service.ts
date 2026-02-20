import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PageMetaDto } from '../../common/dto/page-meta.dto';
import { PageDto } from '../../common/dto/page.dto';
import { CreateOrganizationDto } from '../dto/organization/create-organization.dto';
import { OrganizationDto } from '../dto/organization/organization.dto';
import { UpdateOrganizationLetterlyAdminDto } from '../dto/organization/update-organization-letterly-admin.dto';
import { UpdateOrganizationAdminDto } from '../dto/organization/update-organization-admin.dto';
import { Organization } from '../entities/organization.entity';
import { Configuration } from '../entities/configuration.entity';
import { v4 as uuid } from 'uuid';
import { DocumentBucketService } from '../../documents/services/document-bucket/document-bucket.service';
import { LanguageContext } from '../../languages/services/language-context.service';
import { OrganizationContext } from './organization-context.service';
import { plainToInstance } from 'class-transformer';
import { DocumentVideoService } from '../../documents/services/document-video/document-video.service';
import { OrganizationSearchDto } from '../dto/organization/organization-search.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Program } from '../../programs/entities/program.entity';
import { Logger } from '@nestjs/common';
import { UserService } from '../../user/services/user/user.service';
import { DocumentService } from '../../documents/services/document/document.service';
import { DocumentDto } from '../../documents/dto/document/document.dto';
import { Document } from '../../documents/entities/document.entity';
import { DOCUMENT_ACCESS_PERMISSION } from '../../documents/constants/document-access-permission.constant';
import { DOCUMENT_LINK_ID_TYPE } from '../../documents/constants/document-link-id-type.constant';
import { DocumentBucket } from '../../documents/entities/document-bucket.entity';
import { ClassType } from '../../classes/entities/class-type.entity';
import {
  CLASS_TYPE,
  CLASS_TYPE_LABELS,
} from '../../classes/constants/class-type.constant';
import { Course } from '../../programs/entities/course.entity';
import { COURSE_CLASS_SELECTOR } from '../../programs/constants/course-class-selector.constant';
import { PaymentProcessor } from '../../payments/entities/payment-processor.entity';
import { encrypt } from '../../util/encryption.util';
import { ConfigService } from '@nestjs/config';
import { DefaultsService } from '../../defaults/defaults.service';
import { CacheManagerService } from '../../cache/cache.service';

@Injectable()
export class OrganizationService {
  private readonly logger = new Logger(OrganizationService.name);

  constructor(
    @InjectRepository(Organization)
    private readonly organizationRepository: Repository<Organization>,
    @InjectRepository(Configuration)
    private readonly configurationRepository: Repository<Configuration>,
    private readonly documentBucketService: DocumentBucketService,
    private readonly documentVideoService: DocumentVideoService,
    private readonly languageContext: LanguageContext,
    private readonly organizationContext: OrganizationContext,
    private readonly cacheManager: CacheManagerService,
    private readonly eventEmitter: EventEmitter2,
    @InjectRepository(Program)
    private readonly programRepository: Repository<Program>,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
    @Inject(forwardRef(() => UserService))
    private readonly userService: UserService,
    private readonly configService: ConfigService,
    private readonly defaultsService: DefaultsService,
  ) {}

  async create(
    createOrganizationDto: CreateOrganizationDto,
    logo?: Express.Multer.File,
    favicon?: Express.Multer.File,
    banner?: Express.Multer.File,
  ): Promise<OrganizationDto> {
    const queryRunner =
      this.organizationRepository.manager.connection.createQueryRunner(
        'master',
      );

    await queryRunner.connect();
    await queryRunner.startTransaction();

    // Unset logo from createOrganizationDto if it exists
    if ('logo' in createOrganizationDto) {
      delete createOrganizationDto.logo;
    }

    if ('favicon' in createOrganizationDto) {
      delete createOrganizationDto.favicon;
    }

    if ('banner' in createOrganizationDto) {
      delete createOrganizationDto.banner;
    }

    try {
      if (!createOrganizationDto.frontendUrl) {
        createOrganizationDto.frontendUrl =
          this.configService.get<string>('FRONTEND_URL');
      }

      const organization = queryRunner.manager.create(Organization, {
        ...createOrganizationDto,
        organizationCategory: {
          id: createOrganizationDto.organizationCategoryId,
        },
        ...(createOrganizationDto.rubricNameId && {
          rubricName: {
            id: createOrganizationDto.rubricNameId,
          },
        }),
        colors: createOrganizationDto.colors
          ? Object.fromEntries(
              Object.entries(createOrganizationDto.colors).filter(
                ([, value]) => value !== undefined,
              ),
            )
          : null,
        language: { id: this.languageContext.getID() },
        robotsTxt:
          createOrganizationDto.frontendUrl !==
          this.configService.get<string>('FRONTEND_URL')
            ? createOrganizationDto.robotsTxt
            : null,
      });

      queryRunner.manager.create(Configuration, {
        organization,
        code: uuid(),
        configuration: {},
      });

      await queryRunner.manager.save(organization);

      organization.documentBucket =
        (await this.documentBucketService.createForOrganization(
          organization,
          queryRunner.manager,
        )) as DocumentBucket;

      await this.documentVideoService.createForOrganization(
        organization,
        queryRunner.manager,
      );

      // Upload logo if provided
      if (logo) {
        const logoDocument = (await this.documentService.uploadInternalFile(
          organization,
          logo,
          {
            published: true,
            file: logo,
            title: logo.originalname,
          },
          DOCUMENT_ACCESS_PERMISSION.PUBLIC,
          DOCUMENT_LINK_ID_TYPE.OWNER,
          null,
          undefined,
          queryRunner,
        )) as DocumentDto;
        if (logoDocument) {
          organization.logo = {
            id: logoDocument.id,
          } as Document;
        }
      }

      if (favicon) {
        const faviconDocument = (await this.documentService.uploadInternalFile(
          organization,
          favicon,
          {
            published: true,
            file: favicon,
            title: favicon.originalname,
          },
          DOCUMENT_ACCESS_PERMISSION.PUBLIC,
          DOCUMENT_LINK_ID_TYPE.OWNER,
          null,
          undefined,
          queryRunner,
        )) as DocumentDto;
        if (faviconDocument) {
          organization.favicon = {
            id: faviconDocument.id,
          } as Document;
        }
      }

      if (banner) {
        const bannerDocument = (await this.documentService.uploadInternalFile(
          organization,
          banner,
          {
            published: true,
            file: banner,
            title: banner.originalname,
          },
          DOCUMENT_ACCESS_PERMISSION.PUBLIC,
          DOCUMENT_LINK_ID_TYPE.OWNER,
          null,
          undefined,
          queryRunner,
        )) as DocumentDto;
        if (bannerDocument) {
          organization.banner = {
            id: bannerDocument.id,
          } as Document;
        }
      }

      await queryRunner.manager.save(organization);

      // Check if class types exists
      if (
        (await queryRunner.manager.count(ClassType, {
          where: {
            organization: { id: organization.id },
          },
        })) === 0 &&
        !createOrganizationDto.cloneFromOrganizationId
      ) {
        // Create default class types
        const classTypeKeys = Object.keys(CLASS_TYPE).filter((v) =>
          isNaN(Number(v)),
        );

        for (const classType of classTypeKeys) {
          await queryRunner.manager.save(ClassType, {
            organization,
            classType: classType,
            language: { id: this.languageContext.getID() },
            description: CLASS_TYPE_LABELS[classType],
          });
        }
      }

      // Check if program exists
      if (
        (await queryRunner.manager.count(Program, {
          where: { organization: { id: organization.id } },
        })) === 0 &&
        !createOrganizationDto.cloneFromOrganizationId
      ) {
        // Create default program
        await queryRunner.manager.save(Program, {
          organization,
          language: { id: this.languageContext.getID() },
          programName: 'Default',
          costUSD: 999,
          subscription: false,
          subscriptionFrom: null,
          subscriptionTo: null,
        });
      }

      // Check if course exists
      if (
        (await queryRunner.manager.count(Course, {
          where: { organization: { id: organization.id } },
        })) === 0 &&
        !createOrganizationDto.cloneFromOrganizationId
      ) {
        // Create default course
        await queryRunner.manager.save(Course, {
          organization,
          language: { id: this.languageContext.getID() },
          courseName: 'Default',
          program: {
            id: (
              await queryRunner.manager.findOne(Program, {
                where: { organization: { id: organization.id } },
              })
            ).id,
          },
          classSelector: COURSE_CLASS_SELECTOR.SELECT_MORE_THAN_ONE,
          tutoringSubjects: false,
          costUSD: 999,
          subscription: false,
          subscriptionFrom: null,
          subscriptionTo: null,
          active: true,
        });
      }

      // Create payment processor
      await queryRunner.manager.save(PaymentProcessor, {
        organization,
        paymentProcessorName: 'Stripe',
        secretKey: encrypt(
          createOrganizationDto.stripeSecretKey || '-not-set-',
        ),
        webhookSecret: encrypt(
          createOrganizationDto.stripeWebhookSecret || '-not-set-',
        ),
      });

      await queryRunner.commitTransaction();

      if (createOrganizationDto.cloneFromOrganizationId) {
        this.eventEmitter.emit('clone.organization', {
          fromId: Number(createOrganizationDto.cloneFromOrganizationId),
          toId: Number(organization.id),
        });
      }

      if (
        createOrganizationDto.rubricNameId &&
        !createOrganizationDto.cloneFromOrganizationId
      ) {
        this.eventEmitter.emit('clone.org-rubric-name', {
          organizationId: organization.id,
          rubricNameId: Number(createOrganizationDto.rubricNameId),
        });
      }

      return plainToInstance(OrganizationDto, organization, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(
    pageOptionsDto: OrganizationSearchDto,
  ): Promise<PageDto<OrganizationDto>> {
    const queryBuilder =
      this.organizationRepository.createQueryBuilder('organization');

    queryBuilder
      .leftJoinAndSelect('organization.logo', 'logo')
      .leftJoinAndSelect('organization.favicon', 'favicon')
      .leftJoinAndSelect('organization.banner', 'banner')

      .leftJoinAndSelect('logo.documentLinks', 'documentLinks')
      .leftJoinAndSelect('logo.organization', 'logoOrganization')
      .leftJoinAndSelect(
        'logo.documentAccessPermission',
        'logoAccessPermission',
      )

      .leftJoinAndSelect('favicon.documentLinks', 'faviconDocumentLinks')
      .leftJoinAndSelect('favicon.organization', 'faviconOrganization')
      .leftJoinAndSelect(
        'favicon.documentAccessPermission',
        'faviconAccessPermission',
      )

      .leftJoinAndSelect('banner.documentLinks', 'bannerDocumentLinks')
      .leftJoinAndSelect('banner.organization', 'bannerOrganization')
      .leftJoinAndSelect(
        'banner.documentAccessPermission',
        'bannerAccessPermission',
      )

      .leftJoinAndSelect(
        'organization.organizationCategory',
        'organizationCategory',
      )

      .leftJoinAndSelect('organization.paymentProcessor', 'paymentProcessor');

    queryBuilder.leftJoinAndSelect('organization.rubricName', 'rubricName');

    if (pageOptionsDto.isTemplate !== null) {
      queryBuilder.andWhere('organization.isTemplate = :isTemplate', {
        isTemplate: pageOptionsDto.isTemplate,
      });
    }

    if (pageOptionsDto.active !== null) {
      queryBuilder.andWhere('organization.active = :active', {
        active: pageOptionsDto.active,
      });
    }

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        '(organization.organizationName ILIKE :search OR organization.organizationShortName ILIKE :search)',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    queryBuilder
      .orderBy('organization.organizationName', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();

    const { entities } = await queryBuilder.getRawAndEntities();

    // Get student and coach counts for each organization
    const entitiesWithCounts = await Promise.all(
      entities.map(async (entity) => {
        // Get student count
        const studentCount = await this.userService.getStudentsCount(entity);

        // Get coach count
        const coachCount = await this.userService.getCoachesCount(entity);

        let transformedLogo: DocumentDto;
        let transformedFavicon: DocumentDto;
        let transformedBanner: DocumentDto;

        if (entity.logo) {
          transformedLogo = await this.documentService.transformDocumentToDto(
            entity.logo as Document,
          );
        }

        if (entity.favicon) {
          transformedFavicon =
            await this.documentService.transformDocumentToDto(
              entity.favicon as Document,
            );
        }

        if (entity.banner) {
          transformedBanner = await this.documentService.transformDocumentToDto(
            entity.banner as Document,
          );
        }

        return {
          ...entity,
          studentCount,
          coachCount,
          ...(transformedLogo && { logo: transformedLogo }),
          ...(transformedFavicon && { favicon: transformedFavicon }),
          ...(transformedBanner && { banner: transformedBanner }),
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      OrganizationDto,
      plainToInstance(OrganizationDto, entitiesWithCounts, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findOne(id: string | number): Promise<OrganizationDto> {
    const cacheKey = this.cacheKey(id.toString());

    // Try to get the organization from cache
    await this.cacheManager.del(cacheKey);
    let organization = await this.cacheManager.get<OrganizationDto>(cacheKey);

    if (!organization) {
      const queryBuilder =
        this.organizationRepository.createQueryBuilder('organization');

      queryBuilder
        .leftJoinAndSelect('organization.configuration', 'configuration')
        .leftJoinAndSelect('organization.logo', 'logo')
        .leftJoinAndSelect('organization.favicon', 'favicon')
        .leftJoinAndSelect('organization.banner', 'banner')

        .leftJoinAndSelect('logo.documentLinks', 'documentLinks')
        .leftJoinAndSelect('logo.organization', 'logoOrganization')
        .leftJoinAndSelect(
          'logo.documentAccessPermission',
          'logoAccessPermission',
        )
        .leftJoinAndSelect('favicon.documentLinks', 'faviconDocumentLinks')
        .leftJoinAndSelect('favicon.organization', 'faviconOrganization')
        .leftJoinAndSelect(
          'favicon.documentAccessPermission',
          'faviconAccessPermission',
        )
        .leftJoinAndSelect('banner.documentLinks', 'bannerDocumentLinks')
        .leftJoinAndSelect('banner.organization', 'bannerOrganization')
        .leftJoinAndSelect(
          'banner.documentAccessPermission',
          'bannerAccessPermission',
        )
        .leftJoinAndSelect(
          'organization.organizationCategory',
          'organizationCategory',
        )
        .leftJoinAndSelect('organization.paymentProcessor', 'paymentProcessor')
        .where('organization.language.id = :languageId', {
          languageId: this.languageContext.getID(),
        });

      if (typeof id === 'string') {
        queryBuilder.andWhere(
          'organization.organizationShortName = :shortName',
          {
            shortName: id,
          },
        );
      } else {
        queryBuilder.andWhere('organization.id = :id', { id });
      }

      organization = await queryBuilder.getOne();

      if (!organization) {
        throw new NotFoundException(
          `Organization with ${typeof id === 'string' ? 'short name' : 'ID'} "${id}" not found`,
        );
      }

      if (organization?.logo) {
        organization.logo = await this.documentService.transformDocumentToDto(
          organization.logo as Document,
        );
      }

      if (organization?.favicon) {
        organization.favicon =
          await this.documentService.transformDocumentToDto(
            organization.favicon as Document,
          );
      }

      if (organization?.banner) {
        organization.banner = await this.documentService.transformDocumentToDto(
          organization.banner as Document,
        );
      }

      if (!organization?.frontendUrl) {
        organization.frontendUrl = await this.defaultsService.getFrontendUrl(
          organization.organizationShortName,
        );
      }

      // Cache the organization for 1 hour (3600 seconds)
      await this.cacheManager.set(cacheKey, organization, 3600);
    }

    return plainToInstance(OrganizationDto, organization, {
      excludeExtraneousValues: true,
    });
  }

  async findOneBySlug(
    slug: string,
    exception: boolean = true,
  ): Promise<OrganizationDto> {
    const cacheKey = this.cacheKey(slug);

    // Try to get the organization from cache
    let organization = await this.cacheManager.get<OrganizationDto>(cacheKey);

    if (!organization) {
      // Get language ID, defaulting to 1 (English) if not available
      const languageId = this.languageContext.getID() || 1;

      // If not in cache, fetch from database
      organization = await this.organizationRepository.findOne({
        where: {
          organizationShortName: slug,
          language: { id: languageId },
        },
        relations: {
          configuration: true,
          logo: true,
          organizationCategory: true,
          documentBucket: true,
        },
      });

      if (!organization && exception) {
        throw new NotFoundException(
          `Organization with slug "${slug}" not found`,
        );
      }

      if (!organization && !exception) {
        return null;
      }

      await this.cacheManager.set(cacheKey, organization, 3600);
    }

    return plainToInstance(OrganizationDto, organization, {
      excludeExtraneousValues: true,
    });
  }

  async updateByLetterlyAdmin(
    id: number,
    updateOrganizationDto: UpdateOrganizationLetterlyAdminDto,
    logo?: Express.Multer.File,
    favicon?: Express.Multer.File,
    banner?: Express.Multer.File,
  ): Promise<OrganizationDto> {
    // First check if the organization exists
    const organization = await this.organizationRepository.findOne({
      where: { id, language: { id: Number(this.languageContext.getID()) } },
      relations: [
        'language',
        'logo',
        'favicon',
        'banner',
        'documentBucket',
        'paymentProcessor',
      ],
    });

    if (!organization) {
      throw new NotFoundException(`Organization with ID "${id}" not found`);
    }

    // Unset logo from updateOrganizationDto if it exists
    if ('logo' in updateOrganizationDto) {
      delete updateOrganizationDto.logo;
    }

    if ('favicon' in updateOrganizationDto) {
      delete updateOrganizationDto.favicon;
    }

    if ('banner' in updateOrganizationDto) {
      delete updateOrganizationDto.banner;
    }

    if (
      updateOrganizationDto.filesToRemove &&
      updateOrganizationDto.filesToRemove.length > 0
    ) {
      if (
        organization.logo?.id &&
        updateOrganizationDto.filesToRemove.includes(organization.logo?.id)
      ) {
        await this.documentService.removeDocument(organization.logo?.id);
        organization.logo = null;
      }

      if (
        organization.favicon?.id &&
        updateOrganizationDto.filesToRemove.includes(organization.favicon?.id)
      ) {
        await this.documentService.removeDocument(organization.favicon?.id);
        organization.favicon = null;
      }

      if (
        organization.banner?.id &&
        updateOrganizationDto.filesToRemove.includes(organization.banner?.id)
      ) {
        await this.documentService.removeDocument(organization.banner?.id);
        organization.banner = null;
      }
    }

    // Update the organization with the new data
    this.organizationRepository.merge(organization, {
      ...updateOrganizationDto,
      ...(updateOrganizationDto.colors && {
        colors: updateOrganizationDto.colors
          ? Object.fromEntries(
              Object.entries(updateOrganizationDto.colors).filter(
                ([, value]) => value !== undefined,
              ),
            )
          : null,
      }),
      organizationCategory: {
        id: updateOrganizationDto.organizationCategoryId,
      },
      ...(updateOrganizationDto.rubricNameId && {
        rubricName: { id: updateOrganizationDto.rubricNameId },
      }),
    });

    if (!organization) {
      throw new NotFoundException(`Organization with ID "${id}" not found`);
    }

    if (updateOrganizationDto.stripeSecretKey) {
      organization.paymentProcessor.secretKey = encrypt(
        updateOrganizationDto.stripeSecretKey,
      );
    }

    if (updateOrganizationDto.stripeWebhookSecret) {
      organization.paymentProcessor.webhookSecret = encrypt(
        updateOrganizationDto.stripeWebhookSecret,
      );
    }

    // Upload logo if provided
    if (logo) {
      const logoDocument = (await this.documentService.uploadInternalFile(
        organization,
        logo,
        {
          published: true,
          file: logo,
          title: logo.originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
      )) as DocumentDto;

      // Update organization with logo reference
      if (logoDocument) {
        organization.logo = {
          id: logoDocument.id,
        } as Document;
      }
    }

    // Upload logo if provided
    if (favicon) {
      const faviconDocument = (await this.documentService.uploadInternalFile(
        organization,
        favicon,
        {
          published: true,
          file: favicon,
          title: favicon.originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
      )) as DocumentDto;

      // Update organization with logo reference
      if (faviconDocument) {
        organization.favicon = {
          id: faviconDocument.id,
        } as Document;
      }
    }

    // Upload logo if provided
    if (banner) {
      const bannerDocument = (await this.documentService.uploadInternalFile(
        organization,
        banner,
        {
          published: true,
          file: banner,
          title: banner.originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
      )) as DocumentDto;

      // Update organization with logo reference
      if (bannerDocument) {
        organization.banner = {
          id: bannerDocument.id,
        } as Document;
      }
    }

    if (updateOrganizationDto.openAiKey) {
      organization.openAiKey = encrypt(updateOrganizationDto.openAiKey);
    }

    if (updateOrganizationDto.wordpressApiKey) {
      organization.wordpressApiKey = encrypt(
        updateOrganizationDto.wordpressApiKey,
      );
    }

    if (updateOrganizationDto.wordpressInApiKey) {
      organization.wordpressInApiKey = encrypt(
        updateOrganizationDto.wordpressInApiKey,
      );
    }

    await this.organizationRepository.save(organization);

    await this.cacheManager.del(this.cacheKey(id.toString()));
    await this.cacheManager.del(
      this.cacheKey(organization.organizationShortName),
    );

    return plainToInstance(OrganizationDto, organization, {
      excludeExtraneousValues: true,
    });
  }

  async updateAdmin(
    id: number,
    updateOrganizationDto: UpdateOrganizationAdminDto,
    logo?: Express.Multer.File,
    favicon?: Express.Multer.File,
    banner?: Express.Multer.File,
  ): Promise<OrganizationDto> {
    const organization = await this.organizationRepository.findOne({
      where: {
        id,
        language: { id: this.languageContext.getID() },
      },
      relations: {
        language: true,
        logo: true,
        favicon: true,
        banner: true,
        documentBucket: true,
        paymentProcessor: true,
        rubricName: true,
      },
    });

    if (!organization) {
      throw new NotFoundException(`Organization with ID "${id}" not found`);
    }

    // Unset logo from updateOrganizationDto if it exists
    if ('logo' in updateOrganizationDto) {
      delete updateOrganizationDto.logo;
    }

    if ('favicon' in updateOrganizationDto) {
      delete updateOrganizationDto.favicon;
    }

    if ('banner' in updateOrganizationDto) {
      delete updateOrganizationDto.banner;
    }

    // Update the organization with the new data
    this.organizationRepository.merge(organization, {
      ...updateOrganizationDto,
      ...(updateOrganizationDto.colors && {
        colors: updateOrganizationDto.colors
          ? Object.fromEntries(
              Object.entries(updateOrganizationDto.colors).filter(
                ([, value]) => value !== undefined,
              ),
            )
          : null,
      }),
      ...(updateOrganizationDto.rubricNameId && {
        rubricName: { id: updateOrganizationDto.rubricNameId },
      }),
    });

    if (updateOrganizationDto.robotsTxt) {
      if (
        updateOrganizationDto.frontendUrl !==
        this.configService.get<string>('FRONTEND_URL')
      ) {
        organization.robotsTxt = updateOrganizationDto.robotsTxt;
      } else {
        delete updateOrganizationDto.robotsTxt;
      }
    }

    if (!organization) {
      throw new NotFoundException(`Organization with ID "${id}" not found`);
    }

    // Remove files
    if (
      updateOrganizationDto.filesToRemove &&
      updateOrganizationDto.filesToRemove.length > 0
    ) {
      if (
        organization.logo?.id &&
        updateOrganizationDto.filesToRemove.includes(organization.logo?.id)
      ) {
        await this.documentService.removeDocument(organization.logo?.id);
        organization.logo = null;
      }

      if (
        organization.favicon?.id &&
        updateOrganizationDto.filesToRemove.includes(organization.favicon?.id)
      ) {
        await this.documentService.removeDocument(organization.favicon?.id);
        organization.favicon = null;
      }

      if (
        organization.banner?.id &&
        updateOrganizationDto.filesToRemove.includes(organization.banner?.id)
      ) {
        await this.documentService.removeDocument(organization.banner?.id);
        organization.banner = null;
      }
    }

    // Upload logo if provided
    if (logo) {
      const logoDocument = (await this.documentService.uploadInternalFile(
        organization,
        logo,
        {
          published: true,
          file: logo,
          title: logo.originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
      )) as DocumentDto;

      // Update organization with logo reference
      if (logoDocument) {
        organization.logo = {
          id: logoDocument.id,
        } as Document;
      }
    }

    // Upload logo if provided
    if (favicon) {
      const faviconDocument = (await this.documentService.uploadInternalFile(
        organization,
        favicon,
        {
          published: true,
          file: favicon,
          title: favicon.originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
      )) as DocumentDto;

      // Update organization with logo reference
      if (faviconDocument) {
        organization.favicon = {
          id: faviconDocument.id,
        } as Document;
      }
    }

    // Upload logo if provided
    if (banner) {
      const bannerDocument = (await this.documentService.uploadInternalFile(
        organization,
        banner,
        {
          published: true,
          file: banner,
          title: banner.originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
      )) as DocumentDto;

      // Update organization with logo reference
      if (bannerDocument) {
        organization.banner = {
          id: bannerDocument.id,
        } as Document;
      }
    }

    if (!organization?.paymentProcessor) {
      organization.paymentProcessor = new PaymentProcessor();
      organization.paymentProcessor.paymentProcessorName = 'Stripe';
      organization.paymentProcessor.organization = organization;
      organization.paymentProcessor.secretKey =
        encrypt(updateOrganizationDto?.stripeSecretKey) || '-not-set-';
      organization.paymentProcessor.webhookSecret =
        encrypt(updateOrganizationDto?.stripeWebhookSecret) || '-not-set-';
    }

    if (updateOrganizationDto.stripeSecretKey) {
      organization.paymentProcessor.secretKey = encrypt(
        updateOrganizationDto.stripeSecretKey,
      );
    }

    if (updateOrganizationDto.stripeWebhookSecret) {
      organization.paymentProcessor.webhookSecret = encrypt(
        updateOrganizationDto.stripeWebhookSecret,
      );
    }

    if (updateOrganizationDto.openAiKey) {
      organization.openAiKey = encrypt(updateOrganizationDto.openAiKey);
    }

    if (updateOrganizationDto.wordpressApiKey) {
      organization.wordpressApiKey = encrypt(
        updateOrganizationDto.wordpressApiKey,
      );
    }

    if (updateOrganizationDto.wordpressInApiKey) {
      organization.wordpressInApiKey = encrypt(
        updateOrganizationDto.wordpressInApiKey,
      );
    }

    await this.organizationRepository.save(organization);

    await this.cacheManager.del(this.cacheKey(id.toString()));
    await this.cacheManager.del(
      this.cacheKey(organization.organizationShortName),
    );

    return plainToInstance(OrganizationDto, organization, {
      excludeExtraneousValues: true,
    });
  }

  async remove(id: number): Promise<void> {
    await this.organizationRepository.softDelete({
      language: { id: this.languageContext.getID() },
      id,
    });
  }

  async getOrganizationsCount(): Promise<number> {
    return await this.organizationRepository.count();
  }

  async getSigningKeys(id: number): Promise<{
    keyId: string;
    keySecret: string;
  }> {
    const cacheKey = this.cacheKey(`org-${id}-signing-keys`);

    // Try to get the organization from cache
    let organization = await this.cacheManager.get<any>(cacheKey);

    if (!organization) {
      // If not in cache, fetch from database
      organization = await this.organizationRepository.findOne({
        select: {
          id: true,
          documentVideo: {
            signingKeyId: true,
            signingKeySecret: true,
          },
        },
        where: {
          id,
        },
        relations: {
          documentVideo: true,
        },
      });

      if (!organization) {
        throw new NotFoundException(`Organization with ID "${id}" not found`);
      }

      if (!organization) {
        return null;
      }

      await this.cacheManager.set(cacheKey, organization, 3600 * 24);
    }

    return {
      keyId: organization.documentVideo.signingKeyId,
      keySecret: organization.documentVideo.signingKeySecret,
    };
  }

  cacheKey(slug: string) {
    return `organization:${slug}`;
  }
}
