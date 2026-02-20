import {
  ForbiddenException,
  forwardRef,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import {
  Brackets,
  DataSource,
  QueryRunner,
  Repository,
  SelectQueryBuilder,
} from 'typeorm';
import { RubricName } from '../../assignments/entities/rubric-name.entity';
import { AssignmentService } from '../../assignments/services/assignment/assignment.service';
import { BOOKMARK_TYPE } from '../../bookmarks/constants/bookmark-type.constant';
import { Classes } from '../../classes/entities/classes.entity';
import { Order } from '../../common/constants/order.constant';
import { FilterLessonsDto } from '../../common/dto/dynamic-filters/filter-lessons.dto';
import { PageMetaDto } from '../../common/dto/page-meta.dto';
import { PageOptionsDto } from '../../common/dto/page-options.dto';
import { PageDto } from '../../common/dto/page.dto';
import { UploadAssetDocumentDto } from '../../common/dto/upload-asset-document.dto';
import { DB_TABLES } from '../../config/db-tables';
import { DOCUMENT_ACCESS_PERMISSION } from '../../documents/constants/document-access-permission.constant';
import { DOCUMENT_LINK_ID_TYPE } from '../../documents/constants/document-link-id-type.constant';
import { DocumentDto } from '../../documents/dto/document/document.dto';
import { Document } from '../../documents/entities/document.entity';
import { DocumentService } from '../../documents/services/document/document.service';
import { LanguageContext } from '../../languages/services/language-context.service';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { Organization } from '../../organizations/entities/organization.entity';
import { ClassCourse } from '../../programs/entities/class-course.entity';
import { Course } from '../../programs/entities/course.entity';
import { USER_LINK_OBJECT_TYPE } from '../../user/constants/user-link-object-type.constant';
import { USER_LINK_STATUS } from '../../user/constants/user-link-status.constant';
import { USER_LINK_TYPE } from '../../user/constants/user-link-type.constant';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserLinkObjectType } from '../../user/entities/user-link-object-type.entity';
import { UserLinkStatus } from '../../user/entities/user-link-status.entity';
import { UserLinkType } from '../../user/entities/user-link-type.entity';
import { UserLink } from '../../user/entities/user-link.entity';
import { User } from '../../user/entities/user.entity';
import { CoachService } from '../../user/services/user/coach/coach.service';
import { UserContext } from '../../user/services/user/user-context.service';
import { UserService } from '../../user/services/user/user.service';
import { CLASS_TOPIC_SORT_TYPE } from '../constants/class-topic-sort.constant';
import { STUDENT_PROGRESS } from '../constants/student-progress.constant';
import { ClassTopicSearchAdminDto } from '../dto/class-topic/class-topic-search-admin.dto';
import { ClassTopicSearchDto } from '../dto/class-topic/class-topic-search.dto';
import { ClassTopicDto } from '../dto/class-topic/class-topic.dto';
import { CreateClassTopicDto } from '../dto/class-topic/create-class-topic.dto';
import { UpdateClassTopicDto } from '../dto/class-topic/update-class-topic.dto';
import { ClassDto } from '../dto/class/classes.dto';
import { ClassTopic } from '../entities/class-topic.entity';
import { PublicationType } from '../entities/publication-type.entity';
import { StudentLessonStatus } from '../entities/student-lesson-status.entity';
import { StudentProgress } from '../entities/student-progress.entity';
import { Topic } from '../entities/topic.entity';
import { ClassService } from './classes.service';

@Injectable()
export class ClassTopicService {
  private readonly logger = new Logger(ClassTopicService.name);
  constructor(
    @InjectRepository(ClassTopic)
    private readonly classTopicRepository: Repository<ClassTopic>,
    @Inject(forwardRef(() => ClassService))
    private readonly classService: ClassService,
    private readonly languageContext: LanguageContext,
    private readonly userContext: UserContext,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
    @InjectRepository(Topic)
    private readonly topicRepository: Repository<Topic>,
    private readonly coachService: CoachService,
    private readonly eventEmitter: EventEmitter2,
    @Inject(forwardRef(() => UserService))
    private readonly userService: UserService,
    @Inject(forwardRef(() => AssignmentService))
    private readonly assignmentService: AssignmentService,
    @InjectDataSource()
    private readonly dataSource: DataSource,
    @InjectRepository(Course)
    private readonly courseRepository: Repository<Course>,
    @InjectRepository(ClassCourse)
    private readonly classCourseRepository: Repository<ClassCourse>,
  ) {}

  async create(
    organization: OrganizationDto,
    classInstance: ClassDto,
    createClassTopicDto: CreateClassTopicDto,
    files?: {
      image?: Express.Multer.File[];
      classTopicCoachFiles?: Express.Multer.File[];
      classTopicStudentFiles?: Express.Multer.File[];
    },
  ): Promise<ClassTopicDto> {
    const data = await this.classTopicRepository.manager.transaction(
      async (transactionalEntityManager) => {
        const picture: {
          image?: DocumentDto;
        } = {};

        let topic = await this.topicRepository.findOne({
          where: {
            topicName: createClassTopicDto.title,
            organization: { id: organization.id },
            language: { id: this.languageContext.getID() },
          },
        });

        if (!topic) {
          topic = this.topicRepository.create({
            topicName: createClassTopicDto.title,
            organization: { id: organization.id },
            language: { id: this.languageContext.getID() },
          });
          topic = await transactionalEntityManager.save(topic);
        }

        if (createClassTopicDto.coachId) {
          if (
            !(await this.coachService.existsInOrganization(
              organization,
              createClassTopicDto.coachId,
            ))
          ) {
            throw new NotFoundException(
              `Coach with ID "${createClassTopicDto.coachId}" not found`,
            );
          }
        }

        // Get class's isSubscriptionProgram to inherit it
        const classEntity = await this.classService.findOne(
          organization,
          classInstance.id,
        );

        const classTopic = this.classTopicRepository.create({
          organization: { id: organization.id },
          language: { id: this.languageContext.getID() },
          class: { id: classInstance.id },
          topic,
          title: createClassTopicDto.title,
          publicationType: { id: createClassTopicDto.publicationTypeId },
          averageGrade: 0,
          averageGradeTime: new Date(),
          active: createClassTopicDto.active,
          archive: createClassTopicDto.archive,
          closed: createClassTopicDto.closed,
          order: createClassTopicDto.order || 0,
          isSubscriptionProgram: classEntity.isSubscriptionProgram ?? false,
          ...(createClassTopicDto.archive && {
            archivedAt: new Date(),
          }),
          ...(createClassTopicDto.rubricNameId && {
            rubricName: { id: createClassTopicDto.rubricNameId },
          }),
        });

        if (createClassTopicDto.description !== undefined) {
          classTopic.description = createClassTopicDto.description || null;
        }

        if (createClassTopicDto.coachId !== undefined) {
          classTopic.coach = createClassTopicDto.coachId
            ? ({ id: createClassTopicDto.coachId } as User)
            : null;
        }

        if (files?.image?.[0]) {
          picture.image = (await this.documentService.uploadInternalFile(
            organization,
            files.image[0],
            {
              published: true,
              file: files.image[0],
              title: files.image[0].originalname,
            },
            DOCUMENT_ACCESS_PERMISSION.PUBLIC,
            DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
            classTopic.id,
          )) as DocumentDto;
        }

        if (picture.image) {
          classTopic.image = {
            id: picture.image.id,
          } as Document;
        }

        await transactionalEntityManager.save(classTopic);

        if (
          files?.classTopicCoachFiles &&
          files.classTopicCoachFiles.length > 0
        ) {
          await Promise.all(
            files.classTopicCoachFiles.map((file, index) =>
              this.documentService.uploadInternalFile(
                organization,
                file,
                {
                  published: true,
                  file: file,
                  title: file.originalname,
                  order: index,
                  isDownloadable:
                    createClassTopicDto.classTopicCoachFilesFlags?.[index]
                      ?.isDownloadable !== undefined
                      ? createClassTopicDto.classTopicCoachFilesFlags?.[index]
                          ?.isDownloadable
                      : true,
                },
                DOCUMENT_ACCESS_PERMISSION.COACH,
                DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
                classTopic.id,
              ),
            ),
          );
        }

        if (
          files?.classTopicStudentFiles &&
          files.classTopicStudentFiles.length > 0
        ) {
          await Promise.all(
            files.classTopicStudentFiles.map((file, index) =>
              this.documentService.uploadInternalFile(
                organization,
                file,
                {
                  published: true,
                  file: file,
                  title: file.originalname,
                  order: index,
                  isDownloadable:
                    createClassTopicDto.classTopicStudentFilesFlags?.[index]
                      ?.isDownloadable !== undefined
                      ? createClassTopicDto.classTopicStudentFilesFlags?.[index]
                          ?.isDownloadable
                      : true,
                },
                DOCUMENT_ACCESS_PERMISSION.STUDENT,
                DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
                classTopic.id,
              ),
            ),
          );
        }

        return classTopic;
      },
    );

    const classTopic = await this.findOne(organization, classInstance, data.id);

    const students = await this.userService.getUsersForClass(data.class.id);

    this.eventEmitter.emit('classTopic.created', {
      classTopic: data,
      organization: organization,
      students: students,
    });

    return plainToInstance(
      ClassTopicDto,
      await this.prepareClassTopicImage(classTopic),
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async update(
    organization: OrganizationDto,
    classInstance: ClassDto,
    id: number,
    updateClassTopicDto: UpdateClassTopicDto,
    files?: {
      image?: Express.Multer.File[];
      classTopicCoachFiles?: Express.Multer.File[];
      classTopicStudentFiles?: Express.Multer.File[];
    },
  ): Promise<ClassTopicDto> {
    const picture: {
      image?: DocumentDto;
    } = {};

    const classTopic = await this.classTopicRepository.findOne({
      where: {
        id: id,
        language: { id: this.languageContext.getID() },
        organization: { id: organization.id },
        class: { id: classInstance.id },
      },
      relations: {
        topic: true,
        image: {
          organization: true,
          documentAccessPermission: true,
        },
        coach: true,
        publicationType: true,
      },
    });

    if (!classTopic) {
      throw new NotFoundException(`Class topic with ID "${id}" not found`);
    }

    if (updateClassTopicDto.coachId) {
      if (
        !(await this.coachService.existsInOrganization(
          organization,
          updateClassTopicDto.coachId,
        ))
      ) {
        throw new NotFoundException(
          `Coach with ID "${updateClassTopicDto.coachId}" not found`,
        );
      }
    }

    if (files?.image?.[0]) {
      if (classTopic.image) {
        await this.documentService.removeDocument(classTopic.image.id);
        classTopic.image = null;
      }

      picture.image = (await this.documentService.uploadInternalFile(
        organization,
        files.image[0],
        {
          published: true,
          file: files.image[0],
          title: files.image[0].originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
        DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
        classTopic.id,
      )) as DocumentDto;
    }

    if (files?.classTopicCoachFiles && files.classTopicCoachFiles.length > 0) {
      await Promise.all(
        files.classTopicCoachFiles.map((file, index) => {
          console.log(
            updateClassTopicDto.classTopicCoachFilesFlags?.[index]
              ?.isDownloadable,
            typeof updateClassTopicDto.classTopicCoachFilesFlags?.[index]
              ?.isDownloadable,
          );
          return this.documentService.uploadInternalFile(
            organization,
            file,
            {
              published: true,
              file: file,
              title: file.originalname,
              order: index,
              isDownloadable:
                updateClassTopicDto.classTopicCoachFilesFlags?.[index]
                  ?.isDownloadable !== undefined
                  ? updateClassTopicDto.classTopicCoachFilesFlags?.[index]
                      ?.isDownloadable
                  : true,
            },
            DOCUMENT_ACCESS_PERMISSION.COACH,
            DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
            classTopic.id,
          );
        }),
      );
    }

    if (
      files?.classTopicStudentFiles &&
      files.classTopicStudentFiles.length > 0
    ) {
      await Promise.all(
        files.classTopicStudentFiles.map((file, index) => {
          return this.documentService.uploadInternalFile(
            organization,
            file,
            {
              published: true,
              file: file,
              title: file.originalname,
              order: index,
              isDownloadable:
                updateClassTopicDto.classTopicStudentFilesFlags?.[index]
                  ?.isDownloadable !== undefined
                  ? updateClassTopicDto.classTopicStudentFilesFlags?.[index]
                      ?.isDownloadable
                  : true,
            },
            DOCUMENT_ACCESS_PERMISSION.STUDENT,
            DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
            classTopic.id,
          );
        }),
      );
    }

    if (updateClassTopicDto.reorderFiles) {
      await this.documentService.reorderDocuments(
        organization,
        +id,
        DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
        updateClassTopicDto.reorderFiles,
      );
    }

    // Remove files
    if (
      updateClassTopicDto.filesToRemove &&
      updateClassTopicDto.filesToRemove.length > 0 &&
      !updateClassTopicDto.closed
    ) {
      const documents = await this.documentService.getDocumentsForClassTopic(
        organization,
        +id,
      );

      const documentsToRemoveIds = documents
        .filter((doc) => updateClassTopicDto.filesToRemove.includes(doc.id))
        .map((doc) => doc.id);

      await Promise.all(
        documentsToRemoveIds.map(async (documentId) => {
          const canRemove = await this.documentService.canBeRemoved(
            +id,
            DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
            documentId,
          );

          if (canRemove) {
            await this.documentService.removeDocument(Number(documentId));
          }
        }),
      );

      // Remove images
      if (
        classTopic.image?.id &&
        updateClassTopicDto.filesToRemove.includes(classTopic.image?.id)
      ) {
        await this.documentService.removeDocument(classTopic.image?.id);
        classTopic.image = null;
      }

      delete updateClassTopicDto.filesToRemove;
    }

    if (picture.image) {
      classTopic.image = {
        id: picture.image.id,
      } as Document;
    }

    delete updateClassTopicDto.image;

    if (updateClassTopicDto.title) {
      classTopic.title = updateClassTopicDto.title;
    }

    if (updateClassTopicDto.description !== undefined) {
      classTopic.description = updateClassTopicDto.description || null;
    }

    if (updateClassTopicDto.coachId !== undefined) {
      classTopic.coach = updateClassTopicDto.coachId
        ? ({ id: updateClassTopicDto.coachId } as User)
        : null;
    }

    if (updateClassTopicDto.classId) {
      classTopic.class = { id: updateClassTopicDto.classId } as Classes;
    }

    if (updateClassTopicDto.publicationTypeId) {
      classTopic.publicationType = {
        id: updateClassTopicDto.publicationTypeId,
      } as PublicationType;
    }

    if (updateClassTopicDto.active !== undefined) {
      classTopic.active = updateClassTopicDto.active;
    }

    if (updateClassTopicDto.closed !== undefined) {
      classTopic.closed = updateClassTopicDto.closed;
    }

    if (updateClassTopicDto.order !== undefined) {
      classTopic.order = updateClassTopicDto.order;
    }

    if (updateClassTopicDto.archive !== undefined) {
      classTopic.archive = updateClassTopicDto.archive;

      if (updateClassTopicDto.archive === true) {
        classTopic.archivedAt = new Date();
      } else {
        classTopic.archivedAt = null;
      }
    }

    if (updateClassTopicDto.rubricNameId !== undefined) {
      classTopic.rubricName = updateClassTopicDto.rubricNameId
        ? ({ id: updateClassTopicDto.rubricNameId } as RubricName)
        : null;
    }

    // Inherit isSubscriptionProgram from parent class
    // If classId is being updated, get the new class; otherwise use current class
    const targetClassId = updateClassTopicDto.classId || classInstance.id;
    const targetClass = await this.classService.findOne(
      organization,
      targetClassId,
    );
    classTopic.isSubscriptionProgram =
      targetClass.isSubscriptionProgram ?? false;

    console.log(classTopic.description, updateClassTopicDto.description);

    await this.classTopicRepository.save(classTopic);

    if (updateClassTopicDto.classId) {
      classInstance = await this.classService.findOne(
        organization,
        updateClassTopicDto.classId,
      );
    }

    const classTopicPrepared = await this.prepareClassTopicImage(
      await this.findOne(organization, classInstance, id),
    );

    return plainToInstance(ClassTopicDto, classTopicPrepared, {
      excludeExtraneousValues: true,
    });
  }

  async remove(
    organization: OrganizationDto,
    classInstance: ClassDto,
    id: number,
  ): Promise<void> {
    const data = await this.classTopicRepository.softDelete({
      id,
      class: { id: classInstance.id },
      organization: { id: organization.id },
    });

    if (data.affected === 0) {
      throw new NotFoundException(`Class topic with ID "${id}" not found`);
    }
  }

  async prepareClassTopicImage<T extends { image?: any }>(
    classTopicEntity: T,
  ): Promise<T> {
    if (classTopicEntity.image) {
      classTopicEntity.image =
        (await this.documentService.transformDocumentToDto(
          classTopicEntity.image,
        )) as Document;
    }

    return classTopicEntity;
  }

  async count(organization: OrganizationDto, classId: number): Promise<number> {
    return await this.classTopicRepository.count({
      where: {
        organization: { id: organization.id },
        class: { id: classId },
        active: true,
        archive: false,
      },
    });
  }

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: ClassTopicSearchAdminDto,
    classInstance?: ClassDto,
  ): Promise<PageDto<ClassTopicDto>> {
    const queryBuilder =
      this.classTopicRepository.createQueryBuilder('classTopic');

    queryBuilder
      .leftJoinAndSelect('classTopic.coach', 'coach')
      .leftJoinAndSelect('classTopic.publicationType', 'publicationType')
      .leftJoinAndSelect('classTopic.image', 'image')
      .leftJoinAndSelect('image.organization', 'imageOrganization')
      .leftJoinAndSelect(
        'image.documentAccessPermission',
        'imageDocumentAccessPermission',
      )
      .leftJoinAndSelect('classTopic.topic', 'topic')
      .leftJoinAndSelect('classTopic.rubricName', 'rubricName')
      .innerJoinAndSelect('classTopic.class', 'class');

    queryBuilder
      .orderBy(
        `classTopic.${pageOptionsDto.sortType || CLASS_TOPIC_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('classTopic.createdAt', pageOptionsDto.order);

    queryBuilder
      .where('classTopic.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere('classTopic.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (classInstance) {
      queryBuilder.andWhere('classTopic.classId = :classId', {
        classId: classInstance.id,
      });
    }

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        '(classTopic.title ILIKE :search OR classTopic.description ILIKE :search)',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    if (pageOptionsDto.active !== null) {
      queryBuilder.andWhere('classTopic.active = :active', {
        active: pageOptionsDto.active,
      });
    }

    if (pageOptionsDto.closed !== null) {
      queryBuilder.andWhere('classTopic.closed = :closed', {
        closed: pageOptionsDto.closed,
      });
    }

    if (pageOptionsDto.archive !== null) {
      queryBuilder.andWhere('classTopic.archive = :archive', {
        archive: pageOptionsDto.archive,
      });
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const entitiesPrepared = await Promise.all(
      entities.map(async (entity) => ({
        ...(await this.prepareClassTopicImage(entity)),
        documents: await this.documentService.getDocumentsForClassTopic(
          organization,
          entity.id,
          this?.userContext?.getUserTypeId(),
        ),
      })),
    );

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      ClassTopicDto,
      plainToInstance(ClassTopicDto, entitiesPrepared, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllForFilters(
    organization: OrganizationDto,
    pageOptionsDto?: FilterLessonsDto,
  ): Promise<PageDto<ClassTopicDto>> {
    if (!pageOptionsDto) {
      pageOptionsDto = {
        take: 10000,
        skip: 0,
        order: Order.ASC,
      } as PageOptionsDto;
    }

    const queryBuilder =
      this.classTopicRepository.createQueryBuilder('classTopic');

    queryBuilder
      .leftJoinAndSelect('classTopic.coach', 'coach')
      .leftJoinAndSelect('classTopic.publicationType', 'publicationType')
      .leftJoinAndSelect('classTopic.image', 'image')
      .leftJoinAndSelect('image.organization', 'imageOrganization')
      .leftJoinAndSelect(
        'image.documentAccessPermission',
        'imageDocumentAccessPermission',
      )
      .leftJoinAndSelect('classTopic.topic', 'topic')
      .innerJoinAndSelect('classTopic.class', 'class');

    queryBuilder
      .orderBy(
        `classTopic.${CLASS_TOPIC_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('classTopic.createdAt', pageOptionsDto.order);

    queryBuilder
      .where('classTopic.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere('classTopic.languageId = :lang', {
        lang: this.languageContext.getID(),
      });

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('classTopic.title ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    if (pageOptionsDto.classId) {
      queryBuilder.andWhere('classTopic.classId = :classId', {
        classId: pageOptionsDto.classId,
      });
    }

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      ClassTopicDto,
      plainToInstance(ClassTopicDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllLessonsEnumsForStudent(
    organization: OrganizationDto,
    pageOptionsDto: ClassTopicSearchDto,
  ): Promise<PageDto<ClassTopicDto>> {
    const queryBuilder =
      this.classTopicRepository.createQueryBuilder('classTopic');

    queryBuilder
      .select([
        'classTopic.id',
        'classTopic.title',
        `classTopic.${pageOptionsDto.sortType || CLASS_TOPIC_SORT_TYPE.ORDER}`,
        'classTopic.createdAt',
      ])
      .innerJoin('classTopic.class', 'class')
      .where('classTopic.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere(
        'classTopic.languageId = :lang AND user_link_class.fromId = :user AND user_link_class_topic.fromId = :user',
        {
          lang: this.languageContext.getID(),
          user: this.userContext.getID(true),
        },
      );

    queryBuilder
      .orderBy(
        `classTopic.${pageOptionsDto.sortType || CLASS_TOPIC_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('classTopic.createdAt', pageOptionsDto.order);

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    // User link for classTopic
    this.addUserAuthorizationForClassTopic(
      queryBuilder,
      this.userContext.getID(true),
    );

    // User link for class
    this.classService.addUserAuthorizationForClass(
      queryBuilder,
      this.userContext.getID(true),
    );

    // https://letterly-app.atlassian.net/browse/LA-329
    queryBuilder.andWhere('classTopic.active = :active', { active: true });
    queryBuilder.andWhere('class.active = :active', { active: true });

    if (pageOptionsDto.archive !== null) {
      queryBuilder.andWhere('classTopic.archive = :archive', {
        archive: pageOptionsDto.archive,
      });
    } else {
      queryBuilder.andWhere('classTopic.archive = :archive', {
        archive: false,
      });
    }

    if (pageOptionsDto.closed !== null) {
      queryBuilder.andWhere('classTopic.closed = :closed', {
        closed: pageOptionsDto.closed,
      });
    } else {
      queryBuilder.andWhere('classTopic.closed = :closed', {
        closed: false,
      });
    }

    const itemCount = await queryBuilder.getCount();

    const { entities: classTopics } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      ClassTopicDto,
      plainToInstance(ClassTopicDto, classTopics, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllLessonsEnumsForCoach(
    organization: OrganizationDto,
    pageOptionsDto: ClassTopicSearchDto,
  ): Promise<PageDto<ClassTopicDto>> {
    const queryBuilder =
      this.classTopicRepository.createQueryBuilder('classTopic');

    queryBuilder
      .leftJoinAndSelect('classTopic.coach', 'coach')
      .innerJoinAndSelect('classTopic.publicationType', 'publicationType')
      .innerJoin('classTopic.class', 'class')
      .leftJoin(
        'user_link',
        'student_coach_link',
        'student_coach_link.toId = :coachId AND student_coach_link.userLinkTypeId = :studentCoachLinkType AND student_coach_link.userLinkStatusId = :activeLinkStatus',
        {
          coachId: this.userContext.getID(),
          studentCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
        },
      )
      .leftJoin(
        'user_link',
        'student_topic_link',
        'student_topic_link.fromId = student_coach_link.fromId AND student_topic_link.toId = classTopic.id AND student_topic_link.userLinkTypeId = :studentTopicLinkType AND student_topic_link.userLinkStatusId = :activeLinkStatus',
        {
          studentTopicLinkType: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
        },
      );

    queryBuilder
      .where('classTopic.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere(
        new Brackets((qb) => {
          qb.where('classTopic.coachId = :coachId', {
            coachId: this.userContext.getID(),
          })
            .orWhere(
              'classTopic.coachId IS NULL AND class.coachId = :coachId',
              {
                coachId: this.userContext.getID(),
              },
            )
            .orWhere(
              new Brackets((qb2) => {
                qb2
                  .where('classTopic.coachId IS NULL')
                  .andWhere('class.coachId IS NULL')
                  .andWhere('student_topic_link.id IS NOT NULL');
              }),
            );
        }),
      );

    queryBuilder.andWhere('classTopic.languageId = :lang', {
      lang: this.languageContext.getID(),
    });

    queryBuilder
      .orderBy(
        `classTopic.${pageOptionsDto.sortType || CLASS_TOPIC_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('classTopic.createdAt', pageOptionsDto.order);

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    if (pageOptionsDto.active !== null) {
      queryBuilder.andWhere('classTopic.active = :active', {
        active: pageOptionsDto.active,
      });
    }

    if (pageOptionsDto.archive !== null) {
      queryBuilder.andWhere('classTopic.archive = :archive', {
        archive: pageOptionsDto.archive,
      });
    }

    if (pageOptionsDto.closed !== null) {
      queryBuilder.andWhere('classTopic.closed = :closed', {
        closed: pageOptionsDto.closed,
      });
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      ClassTopicDto,
      plainToInstance(ClassTopicDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllForStudent(
    organization: OrganizationDto,
    classInstance: ClassDto,
    pageOptionsDto: ClassTopicSearchDto,
  ): Promise<PageDto<ClassTopicDto>> {
    const queryBuilder =
      this.classTopicRepository.createQueryBuilder('classTopic');

    queryBuilder
      .innerJoinAndSelect('classTopic.topic', 'topic')
      .innerJoinAndSelect('classTopic.class', 'class')
      .leftJoinAndSelect('classTopic.coach', 'coach') // Coach is not required for specific class topic
      .leftJoinAndSelect('classTopic.image', 'image')
      .leftJoinAndSelect('classTopic.rubricName', 'rubricName')
      .leftJoinAndSelect('image.organization', 'imageOrganization')
      .leftJoinAndSelect(
        'image.documentAccessPermission',
        'imageDocumentAccessPermission',
      )
      .innerJoinAndSelect('classTopic.publicationType', 'publicationType');

    queryBuilder
      .leftJoin(
        'bookmark',
        'bookmark',
        `bookmark.bookmarkRelationId = classTopic.id AND bookmark.userId = :user AND bookmark.bookmarkTypeId = (SELECT id FROM ${DB_TABLES.BOOKMARK_TYPE} WHERE code = :bookmarkType)`,
        {
          user: this.userContext.getID(true),
          bookmarkType: BOOKMARK_TYPE.CLASS_TOPIC,
        },
      )
      .leftJoin('bookmark.bookmarkType', 'bookmarkType')
      .addSelect('bookmark.id', 'bookmarkId')
      .where('classTopic.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere('classTopic.classId = :classId', {
        classId: classInstance.id,
      })
      .andWhere('classTopic.languageId = :lang', {
        lang: this.languageContext.getID(),
      });

    queryBuilder
      .orderBy(
        `classTopic.${pageOptionsDto.sortType || CLASS_TOPIC_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('classTopic.createdAt', pageOptionsDto.order)
      .addOrderBy('classTopic.id', pageOptionsDto.order);

    // Optimized: Use classInstance's isSubscriptionProgram field directly (already loaded)
    // This eliminates the expensive query that was previously used
    const isSubscriptionProgram = classInstance.isSubscriptionProgram ?? false;

    if (isSubscriptionProgram) {
      // For subscription programs, show all class topics (view access)
      // Content access will be checked when accessing individual assignments
      // No need to filter by user_link - all topics are visible for view access
    } else {
      // For bootcamp programs, filter by user_link (existing logic)
      // User link for classTopic
      this.addUserAuthorizationForClassTopic(
        queryBuilder,
        this.userContext.getID(true),
      );

      // User link for class
      this.classService.addUserAuthorizationForClass(
        queryBuilder,
        this.userContext.getID(true),
      );
    }

    // https://letterly-app.atlassian.net/browse/LA-329
    queryBuilder.andWhere('classTopic.active = :active', { active: true });
    queryBuilder.andWhere('class.active = :active', { active: true });

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    if (pageOptionsDto.archive !== null) {
      queryBuilder.andWhere('classTopic.archive = :archive', {
        archive: pageOptionsDto.archive,
      });
    } else {
      queryBuilder.andWhere('classTopic.archive = :archive', {
        archive: false,
      });
    }

    if (pageOptionsDto.closed !== null) {
      queryBuilder.andWhere('classTopic.closed = :closed', {
        closed: pageOptionsDto.closed,
      });
    } else {
      queryBuilder.andWhere('classTopic.closed = :closed', {
        closed: false,
      });
    }

    const itemCount = await queryBuilder.getCount();

    const { entities: classTopics, raw } =
      await queryBuilder.getRawAndEntities();

    const entities = await Promise.all(
      classTopics.map(async (entity, index) => {
        return {
          ...(await this.prepareClassTopicImage(entity)),
          bookmarkId: raw[index].bookmarkId,
          documents: await this.documentService.getDocumentsForClassTopic(
            organization,
            entity.id,
            this?.userContext?.getUserTypeId(),
          ),
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      ClassTopicDto,
      plainToInstance(ClassTopicDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findIdsLinkedToClassIds(classIds: number[]): Promise<number[]> {
    const queryBuilder = this.classTopicRepository
      .createQueryBuilder('ct')
      .select('ct.id', 'id')
      .where('ct.classId IN (:...classIds)', {
        classIds: classIds.length ? classIds : [null],
      });

    const classTopicIds = await queryBuilder.getRawMany();

    if (classTopicIds.length === 0) {
      return [];
    }

    return classTopicIds.map((row) => Number(row.id));
  }

  async findAllForCoach(
    organization: OrganizationDto,
    pageOptionsDto: ClassTopicSearchDto,
    filtered: boolean = true,
    classInstance?: ClassDto,
  ): Promise<PageDto<ClassTopicDto>> {
    const queryBuilder =
      this.classTopicRepository.createQueryBuilder('classTopic');

    queryBuilder
      .innerJoinAndSelect('classTopic.topic', 'topic')
      .leftJoinAndSelect('classTopic.coach', 'coach')
      .leftJoinAndSelect('classTopic.image', 'image')
      .leftJoinAndSelect('classTopic.rubricName', 'rubricName')
      .leftJoinAndSelect('image.organization', 'imageOrganization')
      .leftJoinAndSelect(
        'image.documentAccessPermission',
        'imageDocumentAccessPermission',
      )
      .innerJoinAndSelect('classTopic.publicationType', 'publicationType')
      .innerJoinAndSelect('classTopic.class', 'class')

      // Get students in each class - who have active links to both the class and class topic
      .innerJoin(
        'user_link',
        'studentClassLink',
        'studentClassLink.toId = class.id AND studentClassLink.userLinkTypeId = :studentClassLinkType AND studentClassLink.userLinkStatusId = :activeLinkStatus',
        {
          studentClassLinkType: USER_LINK_TYPE.STUDENT_CLASS,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
        },
      )
      .innerJoin(
        'user_link',
        'studentClassTopicLink',
        'studentClassTopicLink.fromId = studentClassLink.fromId AND studentClassTopicLink.toId = classTopic.id AND studentClassTopicLink.userLinkTypeId = :studentClassTopicLinkType AND studentClassTopicLink.userLinkStatusId = :activeLinkStatus',
        {
          studentClassTopicLinkType: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
        },
      )

      // 1. Student-class coach relationships (highest priority)
      .leftJoin(
        'user_class_coach',
        'studentClassCoach',
        'studentClassCoach.userId = studentClassLink.fromId AND studentClassCoach.classId = class.id',
      )

      // 2. Class coach (second priority)
      // 3. Topic coach (third priority)

      // 4. Direct student-coach links (lowest priority)
      .leftJoin(
        'user_link',
        'directLink',
        'directLink.fromId = studentClassLink.fromId AND directLink.userLinkTypeId = :studentCoachLinkType AND directLink.userLinkStatusId = :activeLinkStatus AND (directLink.expirationDate IS NULL OR directLink.expirationDate >= :now)',
        {
          studentCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
          now: new Date(),
        },
      );

    queryBuilder.setParameter('coachId', this.userContext.getID());

    queryBuilder
      .leftJoin(
        'bookmark',
        'bookmark',
        `bookmark.bookmarkRelationId = classTopic.id AND bookmark.userId = :user AND bookmark.bookmarkTypeId = (SELECT id FROM ${DB_TABLES.BOOKMARK_TYPE} WHERE code = :bookmarkType)`,
        {
          user: this.userContext.getID(),
          bookmarkType: BOOKMARK_TYPE.CLASS_TOPIC,
        },
      )
      .leftJoin('bookmark.bookmarkType', 'bookmarkType')
      .addSelect('bookmark.id', 'bookmarkId')
      .where('classTopic.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere(
        new Brackets((qb) => {
          // Priority 1: Student-class coach exists
          qb.where('studentClassCoach.coachId = :coachId');

          // Priority 2: Class coach (only if no student-class coach)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId = :coachId',
          );

          // Priority 3: Topic coach (only if no student-class coach and no class coach)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId = :coachId',
          );

          // Priority 4: Direct student-coach link (only if no other coach relationship exists)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId IS NULL AND directLink.toId = :coachId',
          );
        }),
      );

    if (filtered && classInstance) {
      queryBuilder.andWhere('classTopic.classId = :classId', {
        classId: classInstance.id,
      });
    }

    queryBuilder.andWhere('classTopic.languageId = :lang', {
      lang: this.languageContext.getID(),
    });

    queryBuilder
      .orderBy(
        `classTopic.${pageOptionsDto.sortType || CLASS_TOPIC_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('classTopic.createdAt', pageOptionsDto.order)
      .addOrderBy('classTopic.id', pageOptionsDto.order);

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    // Apply same default filtering as findAllForStudent for consistency
    if (pageOptionsDto.active !== null) {
      queryBuilder.andWhere('classTopic.active = :active', {
        active: pageOptionsDto.active,
      });
    } else {
      // Default to active topics like findAllForStudent
      queryBuilder.andWhere('classTopic.active = :active', { active: true });
    }

    if (pageOptionsDto.archive !== null) {
      queryBuilder.andWhere('classTopic.archive = :archive', {
        archive: pageOptionsDto.archive,
      });
    } else {
      // Default to non-archived topics like findAllForStudent
      queryBuilder.andWhere('classTopic.archive = :archive', {
        archive: false,
      });
    }

    if (pageOptionsDto.closed !== null) {
      queryBuilder.andWhere('classTopic.closed = :closed', {
        closed: pageOptionsDto.closed,
      });
    } else {
      // Default to non-closed topics like findAllForStudent
      queryBuilder.andWhere('classTopic.closed = :closed', {
        closed: false,
      });
    }

    // Also apply class active filter like findAllForStudent
    queryBuilder.andWhere('class.active = :active', { active: true });

    // To avoid duplicates when multiple students make the same coach effective for a topic
    queryBuilder.distinct(true);

    const itemCount = await queryBuilder.getCount();

    const { entities: classTopics, raw } =
      await queryBuilder.getRawAndEntities();

    const entities = await Promise.all(
      classTopics.map(async (entity, index) => {
        return {
          ...(await this.prepareClassTopicImage(entity)),
          bookmarkId: raw[index]?.bookmarkId || null,
          documents: await this.documentService.getDocumentsForClassTopic(
            organization,
            entity.id,
            this?.userContext?.getUserTypeId(),
          ),
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      ClassTopicDto,
      plainToInstance(ClassTopicDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findOneForCoach(
    organization: OrganizationDto,
    classId: number,
    id: number,
    coachId: number,
  ): Promise<ClassTopicDto> {
    const classTopic = await this.classTopicRepository.findOne({
      select: { class: { id: true }, id: true, coach: { id: true } },
      where: {
        id,
        coach: { id: coachId },
        organization: { id: organization.id },
        class: { id: classId },
      },
      relations: {
        class: true,
        coach: true,
        image: {
          organization: true,
          documentAccessPermission: true,
        },
        rubricName: true,
      },
    });

    return await this.prepareClassTopicImage(classTopic);
  }

  async findOne(
    organization: OrganizationDto,
    classInstance: ClassDto,
    id: number,
  ): Promise<ClassTopicDto> {
    // Use 'view' access for findOne - allows viewing class topic pages for subscription classes
    await this.canUserAccessClassTopic(
      organization,
      this.userContext.getID(true),
      id,
      'view',
    );

    const classTopic = await this.classTopicRepository.findOne({
      where: {
        id,
        language: { id: this.languageContext.getID() },
        organization: { id: organization.id },
        class: { id: classInstance.id },
      },
      relations: {
        class: true,
        image: {
          organization: true,
          documentAccessPermission: true,
        },
        coach: true,
        publicationType: true,
        rubricName: true,
      },
    });

    if (!classTopic) {
      throw new NotFoundException(`Class topic with ID "${id}" not found`);
    }

    return plainToInstance(ClassTopicDto, classTopic, {
      excludeExtraneousValues: true,
    });
  }

  /**
   * Check if a class topic's class is in a subscription program
   * Optimized to use isSubscriptionProgram column instead of JOIN queries
   */
  private async isClassTopicInSubscriptionProgram(
    organization: OrganizationDto,
    classTopicId: number,
  ): Promise<boolean> {
    // Use query builder to avoid TypeORM's DISTINCT query issues with select + relations
    const result = await this.classTopicRepository
      .createQueryBuilder('classTopic')
      .select('classTopic.isSubscriptionProgram', 'isSubscriptionProgram')
      .where('classTopic.id = :classTopicId', { classTopicId })
      .andWhere('classTopic.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('classTopic.deletedAt IS NULL')
      .getRawOne();
    return result?.isSubscriptionProgram ?? false;
  }

  /**
   * Get program IDs for a class topic's class
   */
  private async getClassTopicProgramIds(
    organization: OrganizationDto,
    classTopicId: number,
  ): Promise<number[]> {
    const results = await this.classTopicRepository
      .createQueryBuilder('ct')
      .innerJoin('ct.class', 'class')
      .innerJoin('classCourse', 'cc', 'cc.class = class.id')
      .innerJoin('cc.course', 'course')
      .innerJoin('course.program', 'program')
      .select('DISTINCT program.id', 'programId')
      .where('ct.id = :classTopicId', { classTopicId })
      .andWhere('ct.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('course.program IS NOT NULL')
      .andWhere('ct.deletedAt IS NULL')
      .andWhere('class.deletedAt IS NULL')
      .andWhere('course.deletedAt IS NULL')
      .getRawMany();

    return results
      .map((row) => Number(row.programId))
      .filter((id) => id && !isNaN(id));
  }

  addUserAuthorizationForClassTopic(
    queryBuilder: SelectQueryBuilder<any>,
    userId: number,
    alias: string = 'classTopic',
    relationAlias: string = 'id',
  ): void {
    queryBuilder
      .innerJoin(
        'user_link',
        'user_link_class_topic',
        `${alias}.${relationAlias} = user_link_class_topic.toId`,
      )
      .andWhere('user_link_class_topic.fromId = :user', { user: userId })

      .innerJoin(
        'user_link_class_topic.userLinkType',
        'user_link_class_topic_type',
      )
      .andWhere('user_link_class_topic_type.id = :classTopiclinkType', {
        classTopiclinkType: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
      })

      .innerJoin(
        'user_link_class_topic.userLinkObjectType',
        'user_link_class_topic_object_type',
      )
      .andWhere(
        'user_link_class_topic_object_type.code = :classTopiclinkObjectType',
        {
          classTopiclinkObjectType: USER_LINK_OBJECT_TYPE.CLASSTOPIC,
        },
      )

      .innerJoin(
        'user_link_class_topic.userLinkStatus',
        'user_link_class_topic_status',
      )

      .andWhere('user_link_class_topic_status.id = :classTopiclinkStatus', {
        classTopiclinkStatus: USER_LINK_STATUS.ACTIVE,
      })

      .andWhere(
        '(user_link_class_topic.expirationDate IS NULL OR user_link_class_topic.expirationDate > :classTopicexpirationDate)',
        {
          classTopicexpirationDate: new Date(),
        },
      );
  }

  async canUserAccessClassTopic(
    organization: OrganizationDto,
    ownerId: number,
    classTopicId: number,
    accessType: 'view' | 'content' = 'content',
  ): Promise<void> {
    const queryBuilder =
      this.classTopicRepository.createQueryBuilder('classTopic');

    if (
      Number(this.userContext.getUserTypeId()) === USER_TYPE.ADMINISTRATOR ||
      Number(this.userContext.getUserTypeId()) ===
        USER_TYPE.SUPER_ADMINISTRATOR ||
      Number(this.userContext.getUserTypeId()) ===
        USER_TYPE.LETTERLY_ADMINISTRATOR
    ) {
      return;
    }

    if (Number(this.userContext.getUserTypeId()) === USER_TYPE.COACH) {
      // For coaches, we need to check if they:
      // 1. Are directly assigned as coach to the class topic
      // 2. Are directly assigned as coach to the class
      // 3. Have student-coach relationships with students who are linked to this topic
      // AND the class topic must be in the same organization and language
      queryBuilder
        .leftJoin('classTopic.class', 'class')
        // Get students in each class - who have active links to both the class and class topic
        .innerJoin(
          'user_link',
          'studentClassLink',
          'studentClassLink.toId = class.id AND studentClassLink.userLinkTypeId = :studentClassLinkType AND studentClassLink.userLinkStatusId = :activeLinkStatus',
          {
            studentClassLinkType: USER_LINK_TYPE.STUDENT_CLASS,
            activeLinkStatus: USER_LINK_STATUS.ACTIVE,
          },
        )
        .innerJoin(
          'user_link',
          'studentClassTopicLink',
          'studentClassTopicLink.fromId = studentClassLink.fromId AND studentClassTopicLink.toId = classTopic.id AND studentClassTopicLink.userLinkTypeId = :studentClassTopicLinkType AND studentClassTopicLink.userLinkStatusId = :activeLinkStatus',
          {
            studentClassTopicLinkType: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
            activeLinkStatus: USER_LINK_STATUS.ACTIVE,
          },
        )
        // 1. Student-class coach relationships (highest priority)
        .leftJoin(
          'user_class_coach',
          'studentClassCoach',
          'studentClassCoach.userId = studentClassLink.fromId AND studentClassCoach.classId = class.id',
        )
        // 2. Class coach (second priority)
        // 3. Topic coach (third priority)
        // 4. Direct student-coach links (lowest priority)
        .leftJoin(
          'user_link',
          'directLink',
          'directLink.fromId = studentClassLink.fromId AND directLink.userLinkTypeId = :studentCoachLinkType AND directLink.userLinkStatusId = :activeLinkStatus AND (directLink.expirationDate IS NULL OR directLink.expirationDate >= :now)',
          {
            studentCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
            activeLinkStatus: USER_LINK_STATUS.ACTIVE,
            now: new Date(),
          },
        )
        .where('classTopic.id = :classTopicId', { classTopicId })
        .andWhere('classTopic.organizationId = :organizationId', {
          organizationId: organization.id,
        })
        .andWhere('classTopic.languageId = :languageId', {
          languageId: this.languageContext.getID(),
        });

      queryBuilder.setParameter('coachId', this.userContext.getID());

      queryBuilder.andWhere(
        new Brackets((qb) => {
          // Priority 1: Student-class coach exists
          qb.where('studentClassCoach.coachId = :coachId');
          // Priority 2: Class coach (only if no student-class coach)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId = :coachId',
          );
          // Priority 3: Topic coach (only if no student-class coach and no class coach)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId = :coachId',
          );
          // Priority 4: Direct student-coach link (only if no other coach relationship exists)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId IS NULL AND directLink.toId = :coachId',
          );
        }),
      );
    } else {
      // Check if class topic is in a subscription program
      const isSubscriptionProgram =
        await this.isClassTopicInSubscriptionProgram(
          organization,
          classTopicId,
        );

      if (isSubscriptionProgram) {
        // View access: Always allowed (no checks needed)
        if (accessType === 'view') {
          // Just verify the class topic exists and is in the organization
          queryBuilder
            .where('classTopic.id = :classTopicId', { classTopicId })
            .andWhere('classTopic.organizationId = :organizationId', {
              organizationId: organization.id,
            })
            .andWhere('classTopic.languageId = :languageId', {
              languageId: this.languageContext.getID(),
            });
        } else {
          // Content access: Check user_subscription table
          // A subscription grants access to ALL subscription programs in the organization
          const hasSubscription = await this.classService.hasActiveSubscription(
            ownerId,
            organization.id,
          );

          if (!hasSubscription) {
            throw new ForbiddenException(
              'User is not allowed to perform this action - subscription required (#2)',
            );
          }

          // If user has subscription, verify the class topic exists
          queryBuilder
            .where('classTopic.id = :classTopicId', { classTopicId })
            .andWhere('classTopic.organizationId = :organizationId', {
              organizationId: organization.id,
            })
            .andWhere('classTopic.languageId = :languageId', {
              languageId: this.languageContext.getID(),
            });
        }
      } else {
        // For bootcamp programs, check user_link table (existing logic)
        queryBuilder
          .innerJoin(
            'user_link',
            'user_link_class_topic',
            'classTopic.id = user_link_class_topic.toId',
          )
          .innerJoin(
            'user_link_class_topic.userLinkType',
            'user_link_class_topic_type',
          )
          .innerJoin(
            'user_link_class_topic.userLinkObjectType',
            'user_link_class_topic_object_type',
          )
          .innerJoin(
            'user_link_class_topic.userLinkStatus',
            'user_link_class_topic_status',
          )
          .where('classTopic.id = :classTopicId', { classTopicId })
          .andWhere('classTopic.organizationId = :organizationId', {
            organizationId: organization.id,
          })
          .andWhere('classTopic.languageId = :languageId', {
            languageId: this.languageContext.getID(),
          })
          .andWhere('user_link_class_topic.fromId = :userId', {
            userId: ownerId,
          })
          .andWhere('user_link_class_topic_type.id = :classTopiclinkType', {
            classTopiclinkType: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
          })
          .andWhere(
            'user_link_class_topic_object_type.code = :classTopiclinkObjectType',
            {
              classTopiclinkObjectType: USER_LINK_OBJECT_TYPE.CLASSTOPIC,
            },
          )
          .andWhere('user_link_class_topic_status.id = :classTopiclinkStatus', {
            classTopiclinkStatus: USER_LINK_STATUS.ACTIVE,
          })
          .andWhere(
            '(user_link_class_topic.expirationDate IS NULL OR user_link_class_topic.expirationDate > :classTopicexpirationDate)',
            {
              classTopicexpirationDate: new Date(),
            },
          );
      }
    }
    const count = await queryBuilder.getCount();

    if (!(count > 0)) {
      throw new ForbiddenException(
        'User is not allowed to perform this action (#2)',
      );
    }
  }

  async findAllClassIdsForCoach(
    organization: OrganizationDto,
    userId?: number,
  ): Promise<number[]> {
    const coachId = userId || this.userContext.getID();

    // Find all classes where this coach is the effective coach for at least one student
    const queryBuilder = this.classTopicRepository.manager
      .createQueryBuilder()
      .select('class.id', 'classId')
      .from('class', 'class')

      // Join to student-class links to find all students in classes
      .innerJoin(
        'user_link',
        'studentClassLink',
        'studentClassLink.toId = class.id AND studentClassLink.userLinkTypeId = :studentClassLinkType AND studentClassLink.userLinkStatusId = :activeLinkStatus',
        {
          studentClassLinkType: USER_LINK_TYPE.STUDENT_CLASS,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
        },
      )

      // Left join to student-class coach to check priority 1
      .leftJoin(
        'user_class_coach',
        'studentClassCoach',
        'studentClassCoach.userId = studentClassLink.fromId AND studentClassCoach.classId = class.id',
      )

      // Left join to class topics
      .leftJoin('class_topic', 'classTopic', 'classTopic.classId = class.id')

      // Left join to direct student-coach links (priority 4)
      .leftJoin(
        'user_link',
        'directLink',
        'directLink.fromId = studentClassLink.fromId AND directLink.userLinkTypeId = :studentCoachLinkType AND directLink.userLinkStatusId = :activeLinkStatus',
        {
          studentCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
        },
      )

      // Filter by hierarchy - include a class if it matches any of the coach relationships
      .where(
        '(studentClassCoach.coachId = :coachId OR ' +
          '(studentClassCoach.id IS NULL AND class.coachId = :coachId) OR ' +
          '(studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId = :coachId) OR ' +
          '(studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId IS NULL AND directLink.toId = :coachId))',
        { coachId },
      )
      .andWhere('class.organizationId = :organizationId', {
        organizationId: organization.id,
      });

    const result = await queryBuilder.getRawMany();

    // Extract class IDs from result
    const classIds = result.map((item) => Number(item.classId));

    // Return unique class IDs
    return [...new Set(classIds)];
  }

  async findAllClassTopicIdsForCoach(
    organization: OrganizationDto,
  ): Promise<number[]> {
    const queryBuilder =
      this.classTopicRepository.createQueryBuilder('classTopic');

    queryBuilder
      .select('classTopic.id')
      .where('classTopic.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('classTopic.coachId = :coachId', {
        coachId: this.userContext.getID(),
      });

    const result = await queryBuilder.getRawMany();
    const data = result.map((item) => Number(item.classTopic_id));

    return [...new Set(data)];
  }

  async findAllCoachIDsForClass(
    organization: OrganizationDto,
    classId: number,
  ): Promise<Set<number>> {
    const queryBuilder =
      this.classTopicRepository.createQueryBuilder('classTopic');

    queryBuilder
      .select('classTopic.coachId')
      .where('classTopic.classId = :classId', { classId })
      .andWhere('classTopic.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('classTopic.coachId IS NOT NULL');

    const { raw } = await queryBuilder.getRawAndEntities();

    return new Set(raw.map((item) => item.coachId));
  }

  async uploadClassTopicDocument(
    organization: OrganizationDto,
    classTopicId: number,
    file: null | Express.Multer.File,
    uploadClassTopicDocumentDto: UploadAssetDocumentDto,
  ) {
    let document = null;

    this.documentService.validateFileContent(
      file,
      uploadClassTopicDocumentDto.url,
    );

    if (uploadClassTopicDocumentDto.url) {
      document = await this.documentService.uploadExternalDocument(
        organization,
        {
          url: uploadClassTopicDocumentDto.url,
          published: true,
          documentAccessPermissionId:
            uploadClassTopicDocumentDto.documentAccessPermissionId ||
            DOCUMENT_ACCESS_PERMISSION.STUDENT,
          title: uploadClassTopicDocumentDto.title,
        },
        classTopicId,
        DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
      );
    }

    if (file) {
      document = await this.documentService.uploadInternalFile(
        organization,
        file,
        {
          file,
          published: true,
          documentAccessPermissionId:
            uploadClassTopicDocumentDto.documentAccessPermissionId ||
            DOCUMENT_ACCESS_PERMISSION.STUDENT,
          title: uploadClassTopicDocumentDto.title,
        },
        DOCUMENT_ACCESS_PERMISSION.STUDENT,
        DOCUMENT_LINK_ID_TYPE.CLASS_TOPIC,
        classTopicId,
      );
    }

    return plainToInstance(DocumentDto, document, {
      excludeExtraneousValues: true,
    });
  }

  async classTopicExists(classTopicId: number): Promise<boolean> {
    const queryRunner =
      this.classTopicRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();

    try {
      return await queryRunner.manager.exists(ClassTopic, {
        where: { id: classTopicId },
      });
    } catch (error) {
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async enrollUserToClassTopic(
    enrollments: Array<{
      studentId: number;
      classTopicId: number;
      organizationId: number;
    }>,
    queryRunner: QueryRunner,
  ) {
    try {
      const userLinks = await Promise.all(
        enrollments.map(async ({ studentId, classTopicId }) => {
          const userLinkObjectType = await queryRunner.manager.findOne(
            UserLinkObjectType,
            {
              where: {
                code: USER_LINK_OBJECT_TYPE.CLASSTOPIC,
              },
            },
          );

          let userLink = await queryRunner.manager.findOne(UserLink, {
            where: {
              toId: classTopicId,
              from: { id: studentId },
              userLinkType: {
                id: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
              },
              userLinkObjectType: {
                id: userLinkObjectType.id,
              },
            },
          });

          if (!userLink) {
            userLink = new UserLink();

            userLink.from = { id: studentId } as User;
            userLink.toId = classTopicId;
            userLink.userLinkType = {
              id: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
            } as UserLinkType;

            userLink.userLinkObjectType = {
              id: userLinkObjectType.id,
            } as UserLinkObjectType;

            userLink.userLinkStatus = {
              id: USER_LINK_STATUS.ACTIVE,
            } as UserLinkStatus;
          } else {
            userLink.userLinkStatus = {
              id: USER_LINK_STATUS.ACTIVE,
            } as UserLinkStatus;
          }

          return userLink;
        }),
      );

      if (userLinks.length > 0 && userLinks[0] !== undefined) {
        await queryRunner.manager.save(UserLink, userLinks);
      }

      const studentLessonStatuses = await Promise.all(
        enrollments.map(async ({ studentId, classTopicId, organizationId }) => {
          if (
            !(await queryRunner.manager.exists(StudentLessonStatus, {
              where: {
                user: { id: studentId },
                classTopic: { id: classTopicId },
              },
            }))
          ) {
            const studentLessonStatus = new StudentLessonStatus();

            studentLessonStatus.user = { id: studentId } as User;
            studentLessonStatus.classTopic = { id: classTopicId } as ClassTopic;
            studentLessonStatus.lessonClosed = false;
            studentLessonStatus.averageGrade = 0;
            studentLessonStatus.organization = {
              id: organizationId,
            } as Organization;
            studentLessonStatus.studentProgress = {
              id: STUDENT_PROGRESS.NOT_STARTED,
            } as StudentProgress;

            return studentLessonStatus;
          } else {
            this.logger.log(
              `Student lesson status already exists for student ${studentId} and class topic ${classTopicId}`,
            );
          }
        }),
      );

      if (
        studentLessonStatuses.length > 0 &&
        studentLessonStatuses[0] !== undefined
      ) {
        await queryRunner.manager.save(
          StudentLessonStatus,
          studentLessonStatuses,
        );
      }

      return true;
    } catch (error) {
      throw error;
    }
  }

  async suspendUserFromClassTopic(
    organization: OrganizationDto,
    studentId: number,
    classTopicId: number,
  ): Promise<boolean> {
    const assignmentIds =
      await this.assignmentService.findIdsLinkedToClassTopicIds([classTopicId]);

    if (assignmentIds.length > 0) {
      for await (const assignmentId of assignmentIds) {
        await this.assignmentService.suspendUserFromAssignment(
          organization,
          studentId,
          assignmentId,
        );
      }
    }

    const result = await this.classTopicRepository
      .createQueryBuilder()
      .update(UserLink)
      .set({
        userLinkStatus: { id: USER_LINK_STATUS.SUSPENDED },
      })
      .where('fromId = :studentId', { studentId })
      .andWhere('toId = :classTopicId', { classTopicId })
      .andWhere('userLinkTypeId = :userLinkTypeId', {
        userLinkTypeId: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
      })
      .execute();

    if (result.affected === 0) {
      this.logger.warn(
        `Student with ID "${studentId}" is not enrolled in class topic with ID "${classTopicId}"`,
      );
    }

    return true;
  }

  async getLessonsCount(organization?: OrganizationDto): Promise<number> {
    if (organization) {
      return await this.classTopicRepository.count({
        where: { organization: { id: organization.id } },
      });
    }

    return await this.classTopicRepository.count();
  }

  async getClassTopicsForCoach(
    organization: OrganizationDto,
    coachId: number,
  ): Promise<ClassTopic[]> {
    const queryBuilder =
      this.classTopicRepository.createQueryBuilder('classTopic');

    queryBuilder.select('classTopic.id');
    queryBuilder.addSelect('classTopic.title');
    queryBuilder.addSelect('classTopic.description');

    queryBuilder.where('classTopic.coachId = :coachId', { coachId });
    queryBuilder.andWhere('classTopic.organizationId = :organizationId', {
      organizationId: organization.id,
    });

    return await queryBuilder.getMany();
  }
}
