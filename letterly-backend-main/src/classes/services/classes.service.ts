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
  DataSource,
  In,
  QueryRunner,
  Repository,
  SelectQueryBuilder,
} from 'typeorm';
import { RubricName } from '../../assignments/entities/rubric-name.entity';
import { BOOKMARK_TYPE } from '../../bookmarks/constants/bookmark-type.constant';
import { Order } from '../../common/constants/order.constant';
import { FilterClassesDto } from '../../common/dto/dynamic-filters/filter-classes.dto';
import { EnumDto } from '../../common/dto/enum.dto';
import { PageFetchWithSearchDto } from '../../common/dto/page-fetch-with-search.dto';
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
import { ClassCourseService } from '../../programs/services/class-course.service';
import { Course } from '../../programs/entities/course.entity';
import { ClassCourse } from '../../programs/entities/class-course.entity';
import { USER_LINK_OBJECT_TYPE } from '../../user/constants/user-link-object-type.constant';
import { USER_LINK_STATUS } from '../../user/constants/user-link-status.constant';
import { USER_LINK_TYPE } from '../../user/constants/user-link-type.constant';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { SimpleUserDto } from '../../user/dto/simple-user.dto';
import { UserLinkObjectType } from '../../user/entities/user-link-object-type.entity';
import { UserLinkStatus } from '../../user/entities/user-link-status.entity';
import { UserLinkType } from '../../user/entities/user-link-type.entity';
import { UserLink } from '../../user/entities/user-link.entity';
import { User } from '../../user/entities/user.entity';
import { UserLinkService } from '../../user/services/user-link/user-link.service';
import { CoachService } from '../../user/services/user/coach/coach.service';
import { UserContext } from '../../user/services/user/user-context.service';
import { UserService } from '../../user/services/user/user.service';
import { CLASS_SORT_TYPE } from '../constants/class-sort.constant';
import { STUDENT_PROGRESS } from '../constants/student-progress.constant';

import {
  AssignmentCountByTypeDto,
  ClassAssignmentCountsDto,
} from '../dto/class/class-assignment-counts.dto';
import { ClassSearchAdminDto } from '../dto/class/class-search-admin.dto';
import { ClassSearchDto } from '../dto/class/class-search.dto';
import { ClassInMenuDto } from '../dto/class/classes-in-menu.dto';
import { ClassDto } from '../dto/class/classes.dto';
import { CreateClassDto } from '../dto/class/create-class.dto';
import { UpdateClassDto } from '../dto/class/update-class.dto';
import { BootcampCourseDto } from '../../programs/dto/course/bootcamp-course.dto';
import { ClassType } from '../entities/class-type.entity';
import { Classes } from '../entities/classes.entity';
import { ClassTopic } from '../entities/class-topic.entity';
import { StudentClassStatus } from '../entities/student-class-status.entity';
import { StudentProgress } from '../entities/student-progress.entity';
import { ClassClonerService } from './class-cloner.service';
import { ClassTopicService } from './class-topic.service';
import { UserSubscription } from '../../user/entities/user-subscription.entity';
import { AssignmentStatusService } from '../../assignments/services/assignment/assignment-status.service';
import { Assignment } from '../../assignments/entities/assignment.entity';
import { SubscriptionStatus } from '../../payments/constants/subscription-status.enum';
@Injectable()
export class ClassService {
  private readonly logger = new Logger(ClassService.name);

  constructor(
    @InjectRepository(Classes)
    private readonly classRepository: Repository<Classes>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly languageContext: LanguageContext,
    @Inject(forwardRef(() => ClassTopicService))
    private readonly classTopicService: ClassTopicService,
    private readonly userContext: UserContext,
    @Inject(forwardRef(() => UserService))
    private readonly userService: UserService,
    @Inject(forwardRef(() => UserLinkService))
    private readonly userLinkService: UserLinkService,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
    private readonly coachService: CoachService,
    @Inject(forwardRef(() => ClassCourseService))
    private readonly classCourseService: ClassCourseService,
    private readonly eventEmitter: EventEmitter2,
    private readonly classClonerService: ClassClonerService,
    @InjectDataSource()
    private readonly dataSource: DataSource,
    @InjectRepository(UserSubscription)
    private readonly userSubscriptionRepository: Repository<UserSubscription>,
    @InjectRepository(Course)
    private readonly courseRepository: Repository<Course>,
    @InjectRepository(ClassCourse)
    private readonly classCourseRepository: Repository<ClassCourse>,
    @Inject(forwardRef(() => AssignmentStatusService))
    private readonly assignmentStatusService: AssignmentStatusService,
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,
  ) {}

  // Admin area
  async create(
    organization: OrganizationDto,
    createClassDto: CreateClassDto,
    files?: {
      iconPicture?: Express.Multer.File[];
      smallPicture?: Express.Multer.File[];
      largePicture?: Express.Multer.File[];
      classCoachFiles?: Express.Multer.File[];
      classStudentFiles?: Express.Multer.File[];
    },
  ): Promise<ClassDto> {
    if (createClassDto.coachId) {
      if (
        !(await this.coachService.existsInOrganization(
          organization,
          createClassDto.coachId,
        ))
      ) {
        throw new NotFoundException(
          `Coach with ID "${createClassDto.coachId}" not found`,
        );
      }
    }

    const classEntity = this.classRepository.create({
      organization: { id: organization.id },
      language: { id: this.languageContext.getID() },
      className: createClassDto.className,
      description: createClassDto.description,
      classOverview: createClassDto.classOverview,
      whatYoullLearn: createClassDto.whatYoullLearn,
      bylineText: createClassDto.bylineText,
      classType: { id: createClassDto.classTypeId },
      startAt: createClassDto.startAt,
      endAt: createClassDto.endAt,
      closed: createClassDto.closed,
      active: createClassDto.active,
      archived: createClassDto.archived,
      order: createClassDto.order,
      isTemplate: createClassDto.isTemplate,
      purchasable: createClassDto.purchasable,
    });

    if (createClassDto.coachId !== undefined) {
      classEntity.coach = createClassDto.coachId
        ? ({ id: createClassDto.coachId } as User)
        : null;
    }

    if (createClassDto.rubricNameId) {
      classEntity.rubricName = {
        id: createClassDto.rubricNameId,
      } as RubricName;
    }

    if (createClassDto.relatedBootcampCourseId !== undefined) {
      classEntity.relatedBootcampCourse = createClassDto.relatedBootcampCourseId
        ? ({ id: createClassDto.relatedBootcampCourseId } as Course)
        : null;
    }

    await this.classRepository.save(classEntity);

    const pictures: {
      iconPicture?: DocumentDto;
      smallPicture?: DocumentDto;
      largePicture?: DocumentDto;
    } = {};

    if (files?.iconPicture?.[0]) {
      pictures.iconPicture = await this.documentService.uploadInternalFile(
        organization,
        files.iconPicture[0],
        {
          published: true,
          file: files.iconPicture[0],
          title: files.iconPicture[0].originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
        DOCUMENT_LINK_ID_TYPE.CLASS,
        classEntity.id,
      );
    }

    if (files?.smallPicture?.[0]) {
      pictures.smallPicture = await this.documentService.uploadInternalFile(
        organization,
        files.smallPicture[0],
        {
          published: true,
          file: files.smallPicture[0],
          title: files.smallPicture[0].originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
        DOCUMENT_LINK_ID_TYPE.CLASS,
        classEntity.id,
      );
    }

    if (files?.largePicture?.[0]) {
      pictures.largePicture = await this.documentService.uploadInternalFile(
        organization,
        files.largePicture[0],
        {
          published: true,
          file: files.largePicture[0],
          title: files.largePicture[0].originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
        DOCUMENT_LINK_ID_TYPE.CLASS,
        classEntity.id,
      );
    }

    if (files?.classCoachFiles && files.classCoachFiles.length > 0) {
      await Promise.all(
        files.classCoachFiles.map((file, index) =>
          this.documentService.uploadInternalFile(
            organization,
            file,
            {
              published: true,
              file: file,
              title: file.originalname,
              order: index,
              isDownloadable:
                createClassDto?.classCoachFilesFlags?.[index]
                  ?.isDownloadable !== undefined
                  ? createClassDto?.classCoachFilesFlags?.[index]
                      ?.isDownloadable
                  : true,
            },
            DOCUMENT_ACCESS_PERMISSION.COACH,
            DOCUMENT_LINK_ID_TYPE.CLASS,
            classEntity.id,
          ),
        ),
      );
    }

    if (files?.classStudentFiles && files.classStudentFiles.length > 0) {
      await Promise.all(
        files.classStudentFiles.map((file, index) =>
          this.documentService.uploadInternalFile(
            organization,
            file,
            {
              published: true,
              file: file,
              title: file.originalname,
              order: index,
              isDownloadable:
                createClassDto?.classStudentFilesFlags?.[index]
                  ?.isDownloadable !== undefined
                  ? createClassDto?.classStudentFilesFlags?.[index]
                      ?.isDownloadable
                  : true,
            },
            DOCUMENT_ACCESS_PERMISSION.STUDENT,
            DOCUMENT_LINK_ID_TYPE.CLASS,
            classEntity.id,
          ),
        ),
      );
    }

    if (pictures.iconPicture) {
      classEntity.iconPicture = {
        id: pictures.iconPicture.id,
      } as Document;
    }

    if (pictures.smallPicture) {
      classEntity.smallPicture = {
        id: pictures.smallPicture.id,
      } as Document;
    }

    if (pictures.largePicture) {
      classEntity.largePicture = {
        id: pictures.largePicture.id,
      } as Document;
    }

    const data = await this.classRepository.save(classEntity);

    if (createClassDto.courseIds !== null) {
      const classCourses = await this.classCourseService.assignCoursesToClass(
        organization.id,
        data.id,
        createClassDto.courseIds,
      );

      if (classCourses.length > 0) {
        for await (const classCourse of classCourses) {
          const students = await this.userService.getUsersForCourse(
            classCourse.course.id,
          );

          this.eventEmitter.emit('class.created', {
            class: data,
            organization: organization,
            students: students,
          });
        }
      }

      // Update isSubscriptionProgram after course relationships are established
      await this.updateClassSubscriptionStatus(data.id, organization);
    }

    // Auto-enroll all students in the organization to subscription classes
    // This happens after the class is created and subscription status is determined
    const isSubscriptionProgram = await this.isClassInSubscriptionProgram(
      organization,
      data.id,
    );

    if (isSubscriptionProgram) {
      // Enroll all students in the organization asynchronously to avoid blocking class creation
      this.enrollAllStudentsToSubscriptionClass(data.id, organization.id).catch(
        (error) => {
          this.logger.error(
            `Failed to auto-enroll students to subscription class ${data.id}: ${error.message}`,
            error.stack,
          );
        },
      );
    }

    if (createClassDto.cloneFromClassId) {
      this.eventEmitter.emit('clone.class', {
        fromId: Number(createClassDto.cloneFromClassId),
        toId: Number(data.id),
      });
    }

    return plainToInstance(
      ClassDto,
      await this.prepareClassImages(classEntity),
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: ClassSearchAdminDto,
  ): Promise<PageDto<ClassDto>> {
    const queryBuilder = this.classRepository.createQueryBuilder('class');
    queryBuilder
      .where('class.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere('class.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .leftJoinAndSelect('class.classType', 'classType')
      .leftJoinAndSelect('class.coach', 'coach')
      .leftJoinAndSelect('class.iconPicture', 'iconPicture')
      .leftJoinAndSelect('iconPicture.organization', 'iconPictureOrganization')
      .leftJoinAndSelect(
        'iconPicture.documentAccessPermission',
        'iconPictureAccessPermission',
      )
      .leftJoinAndSelect('class.smallPicture', 'smallPicture')
      .leftJoinAndSelect(
        'smallPicture.organization',
        'smallPictureOrganization',
      )
      .leftJoinAndSelect(
        'smallPicture.documentAccessPermission',
        'smallPictureAccessPermission',
      )
      .leftJoinAndSelect('class.largePicture', 'largePicture')
      .leftJoinAndSelect(
        'largePicture.organization',
        'largePictureOrganization',
      )
      .leftJoinAndSelect('class.rubricName', 'rubricName')
      .leftJoinAndSelect(
        'largePicture.documentAccessPermission',
        'largePictureAccessPermission',
      );

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        'class.className ILIKE :search OR class.description ILIKE :search',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    if (
      pageOptionsDto.isTemplate !== null &&
      pageOptionsDto.isTemplate !== undefined
    ) {
      queryBuilder.andWhere('class.isTemplate = :isTemplate', {
        isTemplate: pageOptionsDto.isTemplate,
      });
    }

    if (pageOptionsDto.active !== null && pageOptionsDto.active !== undefined) {
      queryBuilder.andWhere('class.active = :active', {
        active: pageOptionsDto.active,
      });
    }

    if (pageOptionsDto.closed !== null && pageOptionsDto.closed !== undefined) {
      queryBuilder.andWhere('class.closed = :closed', {
        closed: pageOptionsDto.closed,
      });
    }

    if (
      pageOptionsDto.archived !== null &&
      pageOptionsDto.archived !== undefined
    ) {
      queryBuilder.andWhere('class.archived = :archived', {
        archived: pageOptionsDto.archived,
      });
    }

    if (pageOptionsDto.deleted === true) {
      queryBuilder.andWhere('class.deletedAt IS NOT NULL').withDeleted();
    }

    if (pageOptionsDto.coachId) {
      queryBuilder.andWhere('class.coachId = :coachId', {
        coachId: pageOptionsDto.coachId,
      });
    }

    if (pageOptionsDto.courseId) {
      queryBuilder.leftJoin(
        'class_course',
        'classCourse',
        'classCourse.classId = class.id',
      );

      if (Array.isArray(pageOptionsDto.courseId)) {
        queryBuilder.andWhere('classCourse.courseId IN (:...courseIds)', {
          courseIds: pageOptionsDto.courseId,
        });
      } else {
        queryBuilder.andWhere('classCourse.courseId = :courseId', {
          courseId: pageOptionsDto.courseId,
        });
      }
    }

    queryBuilder
      .orderBy(
        `class.${pageOptionsDto.sortType || CLASS_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('class.createdAt', pageOptionsDto.order);

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const classes = [];

    for await (const entity of entities) {
      const students = await this.userService.getUsersForClass(entity.id);
      const coaches = await this.classTopicService.findAllCoachIDsForClass(
        organization,
        entity.id,
      );

      const courses = await this.classCourseService.findAllForClass(
        organization,
        entity.id,
      );

      if (entity.coach?.id) {
        coaches.add(entity.coach.id);
      }

      classes.push({
        ...(await this.prepareClassImages(entity)),
        students: students,
        studentsCount: students.length,
        coursesCount: courses.length,
        coachesCount: coaches.size,
        topicsCount: await this.classTopicService.count(
          organization,
          entity.id,
        ),
        documents: await this.documentService.getDocumentsForClass(
          organization,
          entity.id,
          this?.userContext?.getUserTypeId(),
        ),
        classCourses: courses,
      });
    }

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      ClassDto,
      plainToInstance(ClassDto, classes, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllForFilters(
    organization: OrganizationDto,
    pageOptionsDto?: FilterClassesDto,
  ): Promise<PageDto<ClassDto>> {
    if (!pageOptionsDto) {
      pageOptionsDto = {
        take: 10000,
        skip: 0,
        order: Order.ASC,
      } as PageOptionsDto;
    }

    const queryBuilder = this.classRepository.createQueryBuilder('class');
    queryBuilder
      .where('class.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere('class.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .leftJoinAndSelect('class.classType', 'classType')
      .leftJoinAndSelect('class.coach', 'coach')
      .leftJoinAndSelect('class.iconPicture', 'iconPicture')
      .leftJoinAndSelect('iconPicture.organization', 'iconPictureOrganization')
      .leftJoinAndSelect(
        'iconPicture.documentAccessPermission',
        'iconPictureAccessPermission',
      )
      .leftJoinAndSelect('class.smallPicture', 'smallPicture')
      .leftJoinAndSelect(
        'smallPicture.organization',
        'smallPictureOrganization',
      )
      .leftJoinAndSelect(
        'smallPicture.documentAccessPermission',
        'smallPictureAccessPermission',
      )
      .leftJoinAndSelect('class.largePicture', 'largePicture')
      .leftJoinAndSelect(
        'largePicture.organization',
        'largePictureOrganization',
      )
      .leftJoinAndSelect(
        'largePicture.documentAccessPermission',
        'largePictureAccessPermission',
      );

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('class.className ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    if (pageOptionsDto.isTemplate !== null) {
      queryBuilder.andWhere('class.isTemplate = :isTemplate', {
        isTemplate: pageOptionsDto.isTemplate,
      });
    }

    if (pageOptionsDto.courseId) {
      queryBuilder.leftJoin(
        'class_course',
        'classCourse',
        'classCourse.classId = class.id',
      );

      if (Array.isArray(pageOptionsDto.courseId)) {
        queryBuilder.andWhere('classCourse.courseId IN (:...courseIds)', {
          courseIds: pageOptionsDto.courseId,
        });
      } else {
        queryBuilder.andWhere('classCourse.courseId = :courseId', {
          courseId: pageOptionsDto.courseId,
        });
      }
    }

    queryBuilder
      .orderBy(`class.${CLASS_SORT_TYPE.ORDER}`, pageOptionsDto.order)
      .addOrderBy('class.createdAt', pageOptionsDto.order);

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    // OPTIMIZATION: Fetch all course/program data in a single query instead of N+1 queries
    const classIds = entities.map((entity) => entity.id);
    let courseProgramData: any[] = [];

    if (classIds.length > 0) {
      const courseProgramQuery = this.classRepository
        .createQueryBuilder('class')
        .leftJoin(
          'class_course',
          'classCourse',
          'classCourse.classId = class.id',
        )
        .leftJoin('course', 'course', 'course.id = classCourse.courseId')
        .leftJoin('program', 'program', 'program.id = course.programId')
        .where('class.id IN (:...classIds)', { classIds })
        .select([
          'class.id as classId',
          'course.courseName as courseName',
          'program.programName as programName',
        ])
        .orderBy('program.programName', 'ASC')
        .addOrderBy('course.courseName', 'ASC');

      courseProgramData = await courseProgramQuery.getRawMany();
    }

    // Create a map for fast lookup
    const courseProgramMap = new Map();
    courseProgramData.forEach((row) => {
      const classId = row.classId;
      if (!courseProgramMap.has(classId)) {
        courseProgramMap.set(classId, {
          courseName: row.courseName,
          programName: row.programName,
        });
      }
    });

    // Process entities using the pre-fetched data
    const processedEntities = entities.map((entity) => {
      const courseInfo = courseProgramMap.get(entity.id);

      // Create combined display name: Program - Course - Class (only if program/course exist)
      let displayName = entity.className;
      const programName = courseInfo?.programName;
      const courseName = courseInfo?.courseName;

      if (programName && courseName) {
        displayName = `${programName} - ${courseName} - ${entity.className}`;
      } else if (courseName) {
        displayName = `${courseName} - ${entity.className}`;
      } else if (programName) {
        displayName = `${programName} - ${entity.className}`;
      }

      // Update the entity with the new display name
      return {
        ...entity,
        className: displayName,
      };
    });

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      ClassDto,
      plainToInstance(ClassDto, processedEntities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async update(
    organization: OrganizationDto,
    id: number,
    updateClassDto: UpdateClassDto,
    files?: {
      iconPicture?: Express.Multer.File[];
      smallPicture?: Express.Multer.File[];
      largePicture?: Express.Multer.File[];
      classCoachFiles?: Express.Multer.File[];
      classStudentFiles?: Express.Multer.File[];
    },
  ): Promise<ClassDto> {
    const classEntity = await this.classRepository.findOne({
      where: {
        id: id,
        organization: { id: organization.id },
        language: { id: this.languageContext.getID() },
      },
      relations: ['iconPicture', 'smallPicture', 'largePicture'],
    });

    const pictures: {
      iconPicture?: DocumentDto;
      smallPicture?: DocumentDto;
      largePicture?: DocumentDto;
    } = {};

    if (!classEntity) {
      throw new NotFoundException(`Class with ID "${id}" not found`);
    }

    if (files?.iconPicture?.[0]) {
      pictures.iconPicture = await this.documentService.uploadInternalFile(
        organization,
        files.iconPicture[0],
        {
          published: true,
          file: files.iconPicture[0],
          title: files.iconPicture[0].originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
        DOCUMENT_LINK_ID_TYPE.CLASS,
        classEntity.id,
      );
    }

    if (files?.smallPicture?.[0]) {
      pictures.smallPicture = await this.documentService.uploadInternalFile(
        organization,
        files.smallPicture[0],
        {
          published: true,
          file: files.smallPicture[0],
          title: files.smallPicture[0].originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
        DOCUMENT_LINK_ID_TYPE.CLASS,
        classEntity.id,
      );
    }

    if (files?.largePicture?.[0]) {
      pictures.largePicture = await this.documentService.uploadInternalFile(
        organization,
        files.largePicture[0],
        {
          published: true,
          file: files.largePicture[0],
          title: files.largePicture[0].originalname,
        },
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
        DOCUMENT_LINK_ID_TYPE.CLASS,
        classEntity.id,
      );
    }

    if (updateClassDto.reorderFiles) {
      await this.documentService.reorderDocuments(
        organization,
        +id,
        DOCUMENT_LINK_ID_TYPE.CLASS,
        updateClassDto.reorderFiles,
      );
    }

    if (
      updateClassDto.filesToRemove &&
      updateClassDto.filesToRemove.length > 0 &&
      !classEntity.closed
    ) {
      const documents = await this.documentService.getDocumentsForClass(
        organization,
        +id,
      );

      if (
        classEntity.iconPicture?.id &&
        updateClassDto.filesToRemove.includes(classEntity.iconPicture?.id)
      ) {
        await this.documentService.removeDocument(classEntity.iconPicture?.id);
        classEntity.iconPicture = null;
      }

      if (
        classEntity.smallPicture?.id &&
        updateClassDto.filesToRemove.includes(classEntity.smallPicture?.id)
      ) {
        await this.documentService.removeDocument(classEntity.smallPicture?.id);
        classEntity.smallPicture = null;
      }

      if (
        classEntity.largePicture?.id &&
        updateClassDto.filesToRemove.includes(classEntity.largePicture?.id)
      ) {
        await this.documentService.removeDocument(classEntity.largePicture?.id);
        classEntity.largePicture = null;
      }

      const documentsToRemoveIds = documents
        .filter((doc) => updateClassDto.filesToRemove.includes(doc.id))
        .map((doc) => doc.id);

      await Promise.all(
        documentsToRemoveIds.map(async (documentId) => {
          const canRemove = await this.documentService.canBeRemoved(
            +id,
            DOCUMENT_LINK_ID_TYPE.CLASS,
            documentId,
          );

          if (canRemove) {
            await this.documentService.removeDocument(Number(documentId));
          }
        }),
      );

      delete updateClassDto.filesToRemove;
    }

    if (files?.classCoachFiles && files.classCoachFiles.length > 0) {
      await Promise.all(
        files.classCoachFiles.map((file, index) => {
          return this.documentService.uploadInternalFile(
            organization,
            file,
            {
              published: true,
              file: file,
              title: file.originalname,
              order: index,
              isDownloadable:
                updateClassDto?.classCoachFilesFlags?.[index]
                  ?.isDownloadable !== undefined
                  ? updateClassDto?.classCoachFilesFlags?.[index]
                      ?.isDownloadable
                  : true,
            },
            DOCUMENT_ACCESS_PERMISSION.COACH,
            DOCUMENT_LINK_ID_TYPE.CLASS,
            classEntity.id,
          );
        }),
      );
    }

    if (files?.classStudentFiles && files.classStudentFiles.length > 0) {
      await Promise.all(
        files.classStudentFiles.map((file, index) => {
          return this.documentService.uploadInternalFile(
            organization,
            file,
            {
              published: true,
              file: file,
              title: file.originalname,
              order: index,
              isDownloadable:
                updateClassDto?.classStudentFilesFlags?.[index]
                  ?.isDownloadable !== undefined
                  ? updateClassDto?.classStudentFilesFlags?.[index]
                      ?.isDownloadable
                  : true,
            },
            DOCUMENT_ACCESS_PERMISSION.STUDENT,
            DOCUMENT_LINK_ID_TYPE.CLASS,
            classEntity.id,
          );
        }),
      );
    }

    if (pictures.iconPicture) {
      classEntity.iconPicture = {
        id: pictures.iconPicture.id,
      } as Document;
    }

    if (pictures.smallPicture) {
      classEntity.smallPicture = {
        id: pictures.smallPicture.id,
      } as Document;
    }

    if (pictures.largePicture) {
      classEntity.largePicture = {
        id: pictures.largePicture.id,
      } as Document;
    }

    delete updateClassDto.filesToRemove;
    delete updateClassDto.largePicture;
    delete updateClassDto.smallPicture;
    delete updateClassDto.iconPicture;

    if (updateClassDto.className) {
      classEntity.className = updateClassDto.className;
    }

    if (updateClassDto.description !== undefined) {
      classEntity.description = updateClassDto.description;
    }

    if (updateClassDto.classOverview !== undefined) {
      classEntity.classOverview = updateClassDto.classOverview;
    }

    if (updateClassDto.whatYoullLearn !== undefined) {
      classEntity.whatYoullLearn = updateClassDto.whatYoullLearn;
    }

    if (updateClassDto.bylineText !== undefined) {
      classEntity.bylineText = updateClassDto.bylineText;
    }

    if (updateClassDto.classTypeId) {
      classEntity.classType = { id: updateClassDto.classTypeId } as ClassType;
    }

    classEntity.isTemplate = updateClassDto.isTemplate;

    if (updateClassDto.purchasable !== undefined) {
      classEntity.purchasable = updateClassDto.purchasable;
    }

    // Check if the coach exists in the organization only for values that are not null and not undefined
    if (updateClassDto.coachId) {
      if (
        !(await this.coachService.existsInOrganization(
          organization,
          updateClassDto.coachId,
        ))
      ) {
        throw new NotFoundException(
          `Coach with ID "${updateClassDto.coachId}" not found`,
        );
      }
    }

    if (updateClassDto.coachId !== undefined) {
      classEntity.coach = updateClassDto.coachId
        ? ({ id: updateClassDto.coachId } as User)
        : null;
    }

    if (updateClassDto.active !== undefined) {
      classEntity.active = updateClassDto.active;
    }

    if (updateClassDto.closed !== undefined) {
      classEntity.closed = updateClassDto.closed;
    }

    if (updateClassDto.archived !== undefined) {
      classEntity.archived = updateClassDto.archived;
    }

    if (updateClassDto.startAt) {
      classEntity.startAt = updateClassDto.startAt;
    }

    if (updateClassDto.endAt) {
      classEntity.endAt = updateClassDto.endAt;
    }

    if (updateClassDto.order) {
      classEntity.order = updateClassDto.order;
    }

    if (updateClassDto.rubricNameId !== undefined) {
      classEntity.rubricName = updateClassDto.rubricNameId
        ? ({ id: updateClassDto.rubricNameId } as RubricName)
        : null;
    }

    if (updateClassDto.relatedBootcampCourseId !== undefined) {
      classEntity.relatedBootcampCourse = updateClassDto.relatedBootcampCourseId
        ? ({ id: updateClassDto.relatedBootcampCourseId } as Course)
        : null;
    }

    if (updateClassDto.courseIds !== undefined) {
      await this.classCourseService.assignCoursesToClass(
        organization.id,
        classEntity.id,
        updateClassDto.courseIds,
      );

      // Recalculate isSubscriptionProgram when course relationships change
      await this.updateClassSubscriptionStatus(classEntity.id, organization);
      
      // Check if class became a subscription class and enroll all students
      const isSubscriptionProgram = await this.isClassInSubscriptionProgram(
        organization,
        classEntity.id,
      );

      if (isSubscriptionProgram) {
        // Enroll all students in the organization asynchronously
        this.enrollAllStudentsToSubscriptionClass(
          classEntity.id,
          organization.id,
        ).catch((error) => {
          this.logger.error(
            `Failed to auto-enroll students to subscription class ${classEntity.id}: ${error.message}`,
            error.stack,
          );
        });
      }
    }

    await this.classRepository.save(classEntity);

    const updatedClass = await this.prepareClassImages(
      await this.findOne(organization, id),
    );

    return plainToInstance(ClassDto, updatedClass, {
      excludeExtraneousValues: true,
    });
  }

  async remove(organization: OrganizationDto, id: number): Promise<void> {
    const data = await this.classRepository.softDelete({
      id,
      language: { id: this.languageContext.getID() },
      organization: { id: organization.id },
    });

    if (data.affected === 0) {
      throw new NotFoundException(`Class with ID "${id}" not found`);
    } else {
      try {
        // Delete all class courses for this class
        await this.classCourseService.deleteAllForClass(id);

        // Suspend all user links for this class
        await this.userLinkService.bulkSuspendUserLinksByClass(id);
      } catch (error) {
        this.logger.error(
          `Error suspending user links for class ${id}: ${error}`,
        );
      }
    }
  }
  // /Admin area

  async findOne(
    organization: OrganizationDto,
    id: number,
    ignoreAccess: boolean = false,
  ): Promise<ClassDto> {
    if (!ignoreAccess) {
      // Allow view access for class pages (intro, outline, description)
      // This allows unsubscribed users to view subscription class pages
      await this.canUserAccessClass(
        organization,
        this.userContext.getID(true),
        id,
        'view',
      );

      // Auto-enroll students in subscription classes
      // This ensures progress tracking works even for unsubscribed users
      const userTypeId = Number(this.userContext.getUserTypeId());
      if (userTypeId === USER_TYPE.STUDENT) {
        const userId = this.userContext.getID(true);
        const isSubscriptionProgram = await this.isClassInSubscriptionProgram(
          organization,
          id,
        );

        if (isSubscriptionProgram) {
          await this.autoEnrollStudentToSubscriptionClass(
            userId,
            id,
            organization.id,
          );
        }
      }
    }

    const classEntity = await this.classRepository.findOne({
      where: {
        id,
        organization: { id: organization.id },
        language: { id: this.languageContext.getID() },
      },
      relations: {
        organization: true,
        classType: true,
        smallPicture: {
          documentLinks: true,
          organization: true,
          documentAccessPermission: true,
        },
        largePicture: {
          documentLinks: true,
          organization: true,
          documentAccessPermission: true,
        },
        iconPicture: {
          documentLinks: true,
          organization: true,
          documentAccessPermission: true,
        },
        classTopics: {
          topic: true,
        },
        rubricName: true,
        coach: {
          userEmail: true,
          userPhone: true,
          bioPicture: {
            documentLinks: true,
            organization: true,
            documentAccessPermission: true,
          },
        },
        relatedBootcampCourse: true,
      },
    });

    if (!classEntity) {
      throw new NotFoundException(`Class with ID "${id}" not found`);
    }

    const courses = await this.classCourseService.findAllForClass(
      organization,
      classEntity.id,
    );

    // Get statistics for the class
    const students = await this.userService.getUsersForClass(classEntity.id);
    const coachIds = await this.classTopicService.findAllCoachIDsForClass(
      organization,
      classEntity.id,
    );

    if (classEntity.coach?.id) {
      coachIds.add(classEntity.coach.id);
    }

    // Get detailed coach information (excluding main coach to avoid duplication)
    const coaches = [];
    for (const coachId of coachIds) {
      // Skip the main class coach as it's already available in classData.coach
      if (coachId === classEntity.coach?.id) {
        continue;
      }

      try {
        const coach = await this.coachService.findOne(coachId, organization);
        coaches.push(coach);
      } catch (error) {
        this.logger.warn(
          `Could not load coach with ID ${coachId}: ${error.message}`,
        );
      }
    }

    const topicsCount = await this.classTopicService.count(
      organization,
      classEntity.id,
    );

    // Transform coach bioPicture to profilePicture URL
    // Handle S3 connection failures gracefully - if transformation fails, leave undefined
    let coachProfilePicture: string | undefined = undefined;
    if (classEntity.coach?.bioPicture) {
      try {
        const picture = await this.documentService.transformDocumentToDto(
          classEntity.coach.bioPicture,
        );
        coachProfilePicture = picture.documentUrl;
      } catch (error) {
        this.logger.warn(
          `Failed to transform coach bioPicture to URL for coach ${classEntity.coach.id}: ${error.message}`,
        );
        // Leave coachProfilePicture as undefined - frontend will show placeholder
      }
    }

    // Transform relatedBootcampCourse to include only needed fields
    let relatedBootcampCourse: BootcampCourseDto | undefined = undefined;
    if (classEntity.relatedBootcampCourse) {
      relatedBootcampCourse = {
        id: classEntity.relatedBootcampCourse.id,
        courseName: classEntity.relatedBootcampCourse.courseName,
        costUSD: classEntity.relatedBootcampCourse.costUSD,
      };
    }

    return plainToInstance(
      ClassDto,
      {
        ...(await this.prepareClassImages(classEntity)),
        coach: classEntity.coach
          ? {
              ...classEntity.coach,
              profilePicture: coachProfilePicture,
            }
          : undefined,
        relatedBootcampCourse,
        classCourses: courses,
        students: students,
        studentsCount: students.length,
        coursesCount: courses.length,
        coachesCount: coachIds.size,
        topicsCount: topicsCount,
        coaches: coaches,
        documents: await this.documentService.getDocumentsForClass(
          organization,
          classEntity.id,
          this?.userContext?.getUserTypeId(),
        ),
      },
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async findAllForStudentMenu(
    organization: OrganizationDto,
  ): Promise<ClassInMenuDto[]> {
    const queryBuilder = this.classRepository.createQueryBuilder('class');

    queryBuilder
      .select([
        'class.id',
        'class.className',
        'class.description',
        'class.order',
        'class.createdAt',
      ])
      .leftJoinAndSelect('class.smallPicture', 'smallPicture')
      .leftJoin(
        'bookmark',
        'bookmark',
        `bookmark.bookmarkRelationId = class.id AND bookmark.userId = :user AND bookmark.bookmarkTypeId = (SELECT id FROM ${DB_TABLES.BOOKMARK_TYPE} WHERE code = :bookmarkType)`,
        {
          user: this.userContext.getID(true),
          bookmarkType: BOOKMARK_TYPE.CLASSES,
        },
      )
      .leftJoin('bookmark.bookmarkType', 'bookmarkType')
      .addSelect('bookmark.id', 'bookmarkId')
      .where('class.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere('class.active = :active', { active: true })
      .andWhere('class.languageId = :lang', {
        lang: this.languageContext.getID(),
      });

    queryBuilder
      .orderBy(`class.${CLASS_SORT_TYPE.ORDER}`, 'ASC')
      .addOrderBy('class.createdAt', 'ASC')
      .skip(0)
      .take(2);

    this.addUserAuthorizationForClass(
      queryBuilder,
      this.userContext.getID(true),
    );

    // https://letterly-app.atlassian.net/browse/LA-329
    queryBuilder.andWhere('class.active = :active', { active: true });

    queryBuilder.andWhere('class.closed = :closed', {
      closed: false,
    });

    const { entities: classes, raw } = await queryBuilder.getRawAndEntities();

    const entities = await Promise.all(
      classes.map(async (entity, index) => {
        return {
          ...(await this.prepareClassImages(entity)),
          bookmarkId: raw[index].bookmarkId,
        };
      }),
    );

    return plainToInstance(ClassInMenuDto, entities, {
      excludeExtraneousValues: true,
    });
  }

  async findAllForStudent(
    organization: OrganizationDto,
    pageOptionsDto: ClassSearchDto,
  ): Promise<PageDto<ClassDto>> {
    const queryBuilder = this.classRepository.createQueryBuilder('class');

    queryBuilder
      .leftJoinAndSelect('class.smallPicture', 'smallPicture')
      .leftJoinAndSelect('class.rubricName', 'rubricName')
      .innerJoinAndSelect('class.classType', 'classType')
      .leftJoin(
        'bookmark',
        'bookmark',
        `bookmark.bookmarkRelationId = class.id AND bookmark.userId = :user AND bookmark.bookmarkTypeId = (SELECT id FROM ${DB_TABLES.BOOKMARK_TYPE} WHERE code = :bookmarkType)`,
        {
          user: this.userContext.getID(true),
          bookmarkType: BOOKMARK_TYPE.CLASSES,
        },
      )
      .leftJoin('bookmark.bookmarkType', 'bookmarkType')
      .addSelect('bookmark.id', 'bookmarkId')
      .where('class.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere('class.languageId = :lang', {
        lang: this.languageContext.getID(),
      });

    queryBuilder
      .orderBy(
        `class.${pageOptionsDto.sortType || CLASS_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('class.createdAt', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    this.addUserAuthorizationForClass(
      queryBuilder,
      this.userContext.getID(true),
    );

    // https://letterly-app.atlassian.net/browse/LA-329
    queryBuilder.andWhere('class.active = :active', { active: true });

    if (pageOptionsDto.closed !== null) {
      queryBuilder.andWhere('class.closed = :closed', {
        closed: pageOptionsDto.closed,
      });
    }

    const itemCount = await queryBuilder.getCount();

    const { entities: classes, raw } = await queryBuilder.getRawAndEntities();

    const entities = await Promise.all(
      classes.map(async (entity, index) => {
        return {
          ...(await this.prepareClassImages(entity)),
          bookmarkId: raw[index].bookmarkId,
          documents: await this.documentService.getDocumentsForClass(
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
      ClassDto,
      plainToInstance(ClassDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAvailableForStudent(
    organization: OrganizationDto,
    studentId: number,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<ClassDto>> {
    const queryBuilder = this.classRepository
      .createQueryBuilder('class')
      .where('class.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('class.active = :active', { active: true })
      .andWhere('class.closed = :closed', { closed: false })
      .andWhere(
        'NOT EXISTS (SELECT 1 FROM user_link userLink WHERE userLink."toId" = class.id AND userLink."fromId" = :studentId AND userLink."userLinkTypeId" = :userLinkTypeId AND userLink."userLinkStatusId" = :userLinkStatusId)',
        {
          studentId,
          userLinkTypeId: USER_LINK_TYPE.STUDENT_CLASS,
          userLinkStatusId: USER_LINK_STATUS.ACTIVE,
        },
      );

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        'class.className ILIKE :search OR class.description ILIKE :search',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    queryBuilder
      .orderBy('class.createdAt', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const classes = await queryBuilder.getMany();

    const itemCount = await queryBuilder.getCount();

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      ClassDto,
      plainToInstance(ClassDto, classes, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllForCoach(
    organization: OrganizationDto,
    pageOptionsDto: ClassSearchDto,
  ): Promise<PageDto<ClassDto>> {
    // Get list of assigned IDs for the coach
    const classesIds =
      await this.classTopicService.findAllClassIdsForCoach(organization);

    const queryBuilder = this.classRepository.createQueryBuilder('class');

    if (classesIds.length > 0) {
      queryBuilder.andWhere(
        'class.id IN (:...classesIds) OR class.coachId = :coachId',
        {
          classesIds,
        },
      );
    } else {
      queryBuilder.where('class.coachId = :coachId');
    }

    queryBuilder
      .andWhere('class.organizationId = :organization', {
        organization: organization.id,
      })
      .leftJoinAndSelect('class.smallPicture', 'smallPicture')
      .leftJoinAndSelect('class.rubricName', 'rubricName')
      .innerJoinAndSelect('class.classType', 'classType')
      .leftJoin(
        'bookmark',
        'bookmark',
        `bookmark.bookmarkRelationId = class.id AND bookmark.userId = :user AND bookmark.bookmarkTypeId = (SELECT id FROM ${DB_TABLES.BOOKMARK_TYPE} WHERE code = :bookmarkType)`,
        {
          user: this.userContext.getID(),
          bookmarkType: BOOKMARK_TYPE.CLASSES,
        },
      )
      .leftJoin('bookmark.bookmarkType', 'bookmarkType')
      .addSelect('bookmark.id', 'bookmarkId')
      .andWhere('class.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .setParameter('coachId', this.userContext.getID())

      .orderBy(
        `class.${pageOptionsDto.sortType || CLASS_SORT_TYPE.ORDER}`,
        pageOptionsDto.order,
      )
      .addOrderBy('class.createdAt', pageOptionsDto.order)

      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (pageOptionsDto.active !== null) {
      queryBuilder.andWhere('class.active = :active', {
        active: pageOptionsDto.active,
      });
    }

    if (pageOptionsDto.closed !== null) {
      queryBuilder.andWhere('class.closed = :closed', {
        closed: pageOptionsDto.closed,
      });
    }

    const itemCount = await queryBuilder.getCount();

    const { entities: classes, raw } = await queryBuilder.getRawAndEntities();
    const entities = await Promise.all(
      classes.map(async (entity, index) => {
        return {
          ...(await this.prepareClassImages(entity)),
          bookmarkId: raw[index].bookmarkId,
          students: await this.userService.getUsersForClass(entity.id),
          documents: await this.documentService.getDocumentsForClass(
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
      ClassDto,
      plainToInstance(ClassDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  addUserAuthorizationForClass(
    queryBuilder: SelectQueryBuilder<any>,
    userId: number,
    alias: string = 'class',
    relationAlias: string = 'id',
  ): void {
    queryBuilder
      .innerJoin(
        'user_link',
        'user_link_class',
        `${alias}.${relationAlias} = user_link_class.toId`,
      )
      .andWhere('user_link_class.fromId = :user', { user: userId })

      .innerJoin('user_link_class.userLinkType', 'user_link_class_type')
      .andWhere('user_link_class_type.id = :classLinkType', {
        classLinkType: USER_LINK_TYPE.STUDENT_CLASS,
      })

      .innerJoin(
        'user_link_class.userLinkObjectType',
        'user_link_class_object_type',
      )
      .andWhere('user_link_class_object_type.code = :classLinkObjectType', {
        classLinkObjectType: USER_LINK_OBJECT_TYPE.CLASSES,
      })

      .innerJoin('user_link_class.userLinkStatus', 'user_link_class_status')
      .andWhere('user_link_class_status.id = :classLinkStatus', {
        classLinkStatus: USER_LINK_STATUS.ACTIVE,
      })

      .andWhere(
        '(user_link_class.expirationDate IS NULL OR user_link_class.expirationDate > :classExpirationDate)',
        {
          classExpirationDate: new Date(),
        },
      );
  }

  async canUserAccessClass(
    organization: OrganizationDto,
    ownerId: number,
    classId: number,
    accessType: 'view' | 'content' = 'content',
  ): Promise<void> {
    if (
      Number(this.userContext.getUserTypeId()) === USER_TYPE.ADMINISTRATOR ||
      Number(this.userContext.getUserTypeId()) ===
        USER_TYPE.SUPER_ADMINISTRATOR ||
      Number(this.userContext.getUserTypeId()) ===
        USER_TYPE.LETTERLY_ADMINISTRATOR
    ) {
      return;
    }

    const queryBuilder = this.classRepository.createQueryBuilder('class');

    queryBuilder
      .where('class.id = :classId', { classId })
      .andWhere('class.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('class.languageId = :langId', {
        langId: this.languageContext.getID(),
      });

    if (Number(this.userContext.getUserTypeId()) === USER_TYPE.COACH) {
      queryBuilder.setParameter('coachId', this.userContext.getID());

      const classIds = await this.classTopicService.findAllClassIdsForCoach(
        organization,
        this.userContext.getID(),
      );

      // Allow access if coach is directly assigned to class OR has topic-based relationships
      if (classIds.length > 0) {
        queryBuilder.andWhere(
          '(class.id IN (:...classIds) OR class.coachId = :coachId)',
          { classIds },
        );
      } else {
        // If no topic-based relationships, only check direct class assignment
        queryBuilder.andWhere('class.coachId = :coachId');
      }
    }

    if (Number(this.userContext.getUserTypeId()) === USER_TYPE.STUDENT) {
      // View access: Always allowed for subscription classes
      if (accessType === 'view') {
        // Just verify the class exists and is in the organization
        // No need to check user_link for view access
      } else {
        // Content access: Check subscription or enrollment
        const isSubscriptionProgram = await this.isClassInSubscriptionProgram(
          organization,
          classId,
        );

        if (isSubscriptionProgram) {
          // For subscription programs, check user_subscription table for content access
          // A subscription grants access to ALL subscription programs in the organization
          const hasSubscription = await this.hasActiveSubscription(
            ownerId,
            organization.id,
          );

          if (!hasSubscription) {
            throw new ForbiddenException(
              'User is not allowed to perform this action - subscription required (#1)',
            );
          }
        } else {
          // For bootcamp programs, check user_link table (existing logic)
          queryBuilder
            .innerJoin(
              'user_link',
              'user_link_class',
              'class.id = user_link_class.toId',
            )
            .andWhere('user_link_class.fromId = :userId', { userId: ownerId })
            .innerJoin('user_link_class.userLinkType', 'user_link_class_type')
            .andWhere('user_link_class_type.id = :classLinkType', {
              classLinkType: USER_LINK_TYPE.STUDENT_CLASS,
            })
            .innerJoin(
              'user_link_class.userLinkObjectType',
              'user_link_class_object_type',
            )
            .andWhere('user_link_class_object_type.code = :classLinkObjectType', {
              classLinkObjectType: USER_LINK_OBJECT_TYPE.CLASSES,
            })
            .innerJoin('user_link_class.userLinkStatus', 'user_link_class_status')
            .andWhere('user_link_class_status.id = :classLinkStatus', {
              classLinkStatus: USER_LINK_STATUS.ACTIVE,
            })
            .andWhere(
              '(user_link_class.expirationDate IS NULL OR user_link_class.expirationDate > :classExpirationDate)',
              {
                classExpirationDate: new Date(),
              },
            );
        }
      }
    }

    const count = await queryBuilder.getCount();

    if (!(count > 0)) {
      throw new ForbiddenException(
        'User is not allowed to perform this action (#1)',
      );
    }
  }

  async uploadClassDocument(
    organization: OrganizationDto,
    classId: number,
    file: null | Express.Multer.File,
    uploadClassDocumentDto: UploadAssetDocumentDto,
  ) {
    let document = null;

    this.documentService.validateFileContent(file, uploadClassDocumentDto.url);

    if (uploadClassDocumentDto.url) {
      document = await this.documentService.uploadExternalDocument(
        organization,
        {
          url: uploadClassDocumentDto.url,
          published: true,
          documentAccessPermissionId:
            uploadClassDocumentDto.documentAccessPermissionId ||
            DOCUMENT_ACCESS_PERMISSION.STUDENT,
          title: uploadClassDocumentDto.title,
        },
        classId,
        DOCUMENT_LINK_ID_TYPE.CLASS,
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
            uploadClassDocumentDto.documentAccessPermissionId ||
            DOCUMENT_ACCESS_PERMISSION.STUDENT,
          title: uploadClassDocumentDto.title,
          isDownloadable: file.isDownloadable || true,
        },
        DOCUMENT_ACCESS_PERMISSION.STUDENT,
        DOCUMENT_LINK_ID_TYPE.CLASS,
        classId,
      );
    }

    return plainToInstance(DocumentDto, document, {
      excludeExtraneousValues: true,
    });
  }

  searchQueryForClasses(
    userId: number,
    userTypeId: number,
    organizationId: number,
    langId?: number,
  ): SelectQueryBuilder<Classes> {
    const classesQueryBuilder = this.classRepository
      .createQueryBuilder('class')
      .innerJoin('class.classType', 'classType')
      .where('class.organizationId = :organizationId', { organizationId });

    if (langId) {
      classesQueryBuilder.andWhere('class.languageId = :langId', {
        langId,
      });
    }

    if (Number(userTypeId) === USER_TYPE.COACH) {
      classesQueryBuilder.andWhere(
        '"class"."coachId" IS NOT NULL AND "class"."coachId" = :coachId',
        {
          coachId: userId,
        },
      );
    }

    if (Number(userTypeId) === USER_TYPE.STUDENT) {
      classesQueryBuilder
        .innerJoin(
          'user_link',
          'user_link_class',
          'class.id = user_link_class.toId',
        )
        .innerJoin('user_link_class.userLinkType', 'user_link_class_type')
        .innerJoin(
          'user_link_class.userLinkObjectType',
          'user_link_class_object_type',
        )
        .innerJoin('user_link_class.userLinkStatus', 'user_link_class_status')
        .andWhere('user_link_class.fromId = :userId', { userId })
        .andWhere('user_link_class_type.id = :classLinkType', {
          classLinkType: USER_LINK_TYPE.STUDENT_CLASS,
        })
        .andWhere('user_link_class_object_type.code = :classLinkObjectType', {
          classLinkObjectType: USER_LINK_OBJECT_TYPE.CLASSES,
        })
        .andWhere('user_link_class_status.id = :classLinkStatus', {
          classLinkStatus: USER_LINK_STATUS.ACTIVE,
        });
    }

    return classesQueryBuilder;
  }

  async prepareClassImages<
    T extends { smallPicture?: any; largePicture?: any; iconPicture?: any },
  >(classEntity: T): Promise<T> {
    if (classEntity.smallPicture) {
      classEntity.smallPicture =
        (await this.documentService.transformDocumentToDto(
          classEntity.smallPicture,
        )) as Document;
    }

    if (classEntity.largePicture) {
      classEntity.largePicture =
        (await this.documentService.transformDocumentToDto(
          classEntity.largePicture,
        )) as Document;
    }

    if (classEntity.iconPicture) {
      classEntity.iconPicture =
        (await this.documentService.transformDocumentToDto(
          classEntity.iconPicture,
        )) as Document;
    }

    return classEntity;
  }

  async enrollUserToClass(
    enrollments: Array<{
      studentId: number;
      classId: number;
      organizationId: number;
    }>,
    queryRunner: QueryRunner,
  ) {
    try {
      const userLinks = await Promise.all(
        enrollments.map(async ({ studentId, classId }) => {
          const userLinkObjectType = await queryRunner.manager.findOne(
            UserLinkObjectType,
            {
              where: {
                code: USER_LINK_OBJECT_TYPE.CLASSES,
              },
            },
          );

          let userLink = await queryRunner.manager.findOne(UserLink, {
            where: {
              toId: classId,
              from: { id: studentId },
              userLinkType: {
                id: USER_LINK_TYPE.STUDENT_CLASS,
              },
              userLinkObjectType: {
                id: userLinkObjectType.id,
              },
            },
          });

          if (!userLink) {
            userLink = new UserLink();

            userLink.from = { id: studentId } as User;
            userLink.toId = classId;
            userLink.userLinkType = {
              id: USER_LINK_TYPE.STUDENT_CLASS,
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

      const studentClassStatuses = enrollments.map(
        ({ studentId, classId, organizationId }) => {
          const studentClassStatus = new StudentClassStatus();

          studentClassStatus.user = { id: studentId } as User;
          studentClassStatus.class = { id: classId } as Classes;
          studentClassStatus.classClosed = false;
          studentClassStatus.averageGrade = 0;
          studentClassStatus.organization = {
            id: organizationId,
          } as Organization;
          studentClassStatus.studentProgress = {
            id: STUDENT_PROGRESS.NOT_STARTED,
          } as StudentProgress;

          return studentClassStatus;
        },
      );

      if (
        studentClassStatuses.length > 0 &&
        studentClassStatuses[0] !== undefined
      ) {
        await queryRunner.manager.save(
          StudentClassStatus,
          studentClassStatuses,
        );
      }

      return true;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Auto-enroll a student to a subscription class when they view it
   * This ensures progress tracking works even for unsubscribed users
   * Only enrolls if the student is not already enrolled and belongs to the same organization
   */
  async autoEnrollStudentToSubscriptionClass(
    studentId: number,
    classId: number,
    organizationId: number,
  ): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner('master');
    await queryRunner.connect();

    try {
      // Verify student belongs to the same organization as the class
      const student = await queryRunner.manager.findOne(User, {
        where: { id: studentId },
        relations: ['organization'],
        select: ['id'],
      });

      if (!student) {
        this.logger.warn(
          `Student ${studentId} not found, skipping auto-enrollment`,
        );
        return;
      }

      if (!student.organization || student.organization.id !== organizationId) {
        this.logger.warn(
          `Student ${studentId} (org: ${student.organization?.id || 'unknown'}) cannot be enrolled to class ${classId} (org: ${organizationId}) - organization mismatch`,
        );
        return;
      }

      // Check if student is already enrolled
      const userLinkObjectType = await queryRunner.manager.findOne(
        UserLinkObjectType,
        {
          where: {
            code: USER_LINK_OBJECT_TYPE.CLASSES,
          },
        },
      );

      const existingEnrollment = await queryRunner.manager.findOne(UserLink, {
        where: {
          toId: classId,
          from: { id: studentId },
          userLinkType: {
            id: USER_LINK_TYPE.STUDENT_CLASS,
          },
          userLinkObjectType: {
            id: userLinkObjectType.id,
          },
        },
      });

      // If already enrolled, skip
      if (existingEnrollment) {
        return;
      }

      // Start transaction
      await queryRunner.startTransaction();

      try {
        // Enroll to class
        await this.enrollUserToClass(
          [
            {
              studentId,
              classId,
              organizationId,
            },
          ],
          queryRunner,
        );

        // Get class topics and enroll to them
        const classTopics = await queryRunner.manager.find(ClassTopic, {
          where: {
            class: { id: classId },
            organization: { id: organizationId },
          },
        });

        if (classTopics && classTopics.length > 0) {
          for (const classTopic of classTopics) {
            await this.classTopicService.enrollUserToClassTopic(
              [
                {
                  studentId,
                  classTopicId: classTopic.id,
                  organizationId,
                },
              ],
              queryRunner,
            );

            // Enroll to assignments (matching normal enrollment flow)
            const assignments = await queryRunner.manager.find(Assignment, {
              where: {
                classTopic: { id: classTopic.id },
              },
            });

            if (assignments.length > 0) {
              await this.assignmentStatusService.enrollUserToAssignment(
                assignments.map((assignment) => ({
                  studentId,
                  assignmentId: assignment.id,
                  organizationId,
                })),
                queryRunner,
              );
            }
          }
        }

        await queryRunner.commitTransaction();
        this.logger.log(
          `Auto-enrolled student ${studentId} to subscription class ${classId}`,
        );
      } catch (error) {
        await queryRunner.rollbackTransaction();
        this.logger.error(
          `Failed to auto-enroll student ${studentId} to class ${classId}: ${error.message}`,
        );
        // Don't throw - we don't want to break the view if enrollment fails
      }
    } finally {
      await queryRunner.release();
    }
  }

  /**
   * Enroll all students in an organization to a subscription class
   * This is called when a new subscription class is created
   */
  async enrollAllStudentsToSubscriptionClass(
    classId: number,
    organizationId: number,
  ): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner('master');
    await queryRunner.connect();

    try {
      // Get all students in the organization
      const students = await queryRunner.manager.find(User, {
        where: {
          organization: { id: organizationId },
          userType: { id: USER_TYPE.STUDENT },
        },
        select: ['id'],
      });

      if (students.length === 0) {
        this.logger.log(
          `No students found in organization ${organizationId} to enroll to class ${classId}`,
        );
        return;
      }

      this.logger.log(
        `Auto-enrolling ${students.length} student(s) to subscription class ${classId}`,
      );

      // Start transaction
      await queryRunner.startTransaction();

      try {
        // Prepare enrollments
        const enrollments = students.map((student) => ({
          studentId: student.id,
          classId,
          organizationId,
        }));

        // Enroll all students to the class
        await this.enrollUserToClass(enrollments, queryRunner);

        // Get class topics and enroll students to them
        const classTopics = await queryRunner.manager.find(ClassTopic, {
          where: {
            class: { id: classId },
            organization: { id: organizationId },
          },
        });

        if (classTopics && classTopics.length > 0) {
          for (const classTopic of classTopics) {
            const topicEnrollments = students.map((student) => ({
              studentId: student.id,
              classTopicId: classTopic.id,
              organizationId,
            }));

            await this.classTopicService.enrollUserToClassTopic(
              topicEnrollments,
              queryRunner,
            );

            // Enroll to assignments (matching normal enrollment flow)
            const assignments = await queryRunner.manager.find(Assignment, {
              where: {
                classTopic: { id: classTopic.id },
              },
            });

            if (assignments.length > 0) {
              const assignmentEnrollments = students.flatMap((student) =>
                assignments.map((assignment) => ({
                  studentId: student.id,
                  assignmentId: assignment.id,
                  organizationId,
                })),
              );

              await this.assignmentStatusService.enrollUserToAssignment(
                assignmentEnrollments,
                queryRunner,
              );
            }
          }
        }

        await queryRunner.commitTransaction();
        this.logger.log(
          `Successfully auto-enrolled ${students.length} student(s) to subscription class ${classId}`,
        );
      } catch (error) {
        await queryRunner.rollbackTransaction();
        this.logger.error(
          `Failed to auto-enroll students to subscription class ${classId}: ${error.message}`,
          error.stack,
        );
        throw error;
      }
    } finally {
      await queryRunner.release();
    }
  }

  async suspendUserFromClass(
    organization: OrganizationDto,
    studentId: number,
    classId: number,
  ): Promise<boolean> {
    const classTopicIds = await this.classTopicService.findIdsLinkedToClassIds([
      classId,
    ]);

    if (classTopicIds.length > 0) {
      for await (const classTopicId of classTopicIds) {
        await this.classTopicService.suspendUserFromClassTopic(
          organization,
          studentId,
          classTopicId,
        );
      }
    }

    const result = await this.classRepository
      .createQueryBuilder()
      .update(UserLink)
      .set({
        userLinkStatus: { id: USER_LINK_STATUS.SUSPENDED },
      })
      .where('fromId = :studentId', { studentId })
      .andWhere('toId = :classId', { classId })
      .andWhere('userLinkTypeId = :userLinkTypeId', {
        userLinkTypeId: USER_LINK_TYPE.STUDENT_CLASS,
      })
      .execute();

    if (result.affected === 0) {
      this.logger.warn(
        `Student with ID "${studentId}" is not enrolled in class with ID "${classId}"`,
      );
    }

    return true;
  }

  async classExists(classId: number): Promise<boolean> {
    return await this.classRepository.exists({
      where: { id: classId },
    });
  }

  async classExistsAndActive(classId: number): Promise<boolean> {
    return await this.classRepository.exists({
      where: {
        id: classId,
        active: true,
        closed: false,
        archived: false,
      },
    });
  }

  async getClassesCount(organization?: OrganizationDto): Promise<number> {
    if (organization) {
      return await this.classRepository.count({
        where: { organization: { id: organization.id } },
      });
    }

    return await this.classRepository.count();
  }

  async getClassesForCoach(
    organization: OrganizationDto,
    coachId: number,
  ): Promise<Classes[]> {
    const queryBuilder = this.classRepository.createQueryBuilder('class');

    queryBuilder.select('class.id');
    queryBuilder.addSelect('class.className');
    queryBuilder.addSelect('class.description');

    queryBuilder.where('class.coachId = :coachId', { coachId });
    queryBuilder.andWhere('class.organizationId = :organizationId', {
      organizationId: organization.id,
    });

    return await queryBuilder.getMany();
  }

  async getAssignmentCountsByType(
    organization: OrganizationDto,
    classId: number,
  ): Promise<ClassAssignmentCountsDto> {
    // Query to get assignment counts by type for a specific class
    const query = `
      SELECT 
        at."assignmentType", 
        COUNT(a.id) as count
      FROM assignment_type at
      LEFT JOIN assignment a ON a."assignmentTypeId" = at.id 
        AND EXISTS (
          SELECT 1 FROM class_topic ct 
          WHERE ct.id = a."classTopicId" 
            AND ct."classId" = $1 
            AND ct."organizationId" = $2
        )
      WHERE at."languageId" = $3
      GROUP BY at.id, at."assignmentType"
      ORDER BY at."assignmentType"
    `;

    // Query to get assignment status counts (drafts, submissions, completed)
    const statusQuery = `
      WITH class_assignments AS (
        SELECT a.id 
        FROM assignment a
        INNER JOIN class_topic ct ON ct.id = a."classTopicId"
        WHERE ct."classId" = $1 AND ct."organizationId" = $2
      )
      SELECT 
        -- Count drafts (assignment status types 1,3,5,7,9,11,13 are DRAFT_1 to DRAFT_7)
        COUNT(CASE WHEN aost.id IN (1,3,5,7,9,11,13) THEN 1 END) as total_drafts,
        -- Count submissions (submission status type 2 is SUBMITTED)
        COUNT(CASE WHEN sst.id = 2 THEN 1 END) as total_submissions,
        -- Count completed (assignment status type 19 is COMPLETED)
        COUNT(CASE WHEN aost.id = 19 THEN 1 END) as total_completed
      FROM class_assignments ca
      LEFT JOIN assignment_status ast ON ast."assignmentId" = ca.id
      LEFT JOIN assignment_overall_status_type aost ON aost.id = ast."assignmentOverallStatusTypeId"
      LEFT JOIN submission_status_type sst ON sst.id = ast."submissionStatusTypeId"
    `;

    const languageId = this.languageContext.getID();

    // Execute both queries
    const [rawResults, statusResults] = await Promise.all([
      this.classRepository.query(query, [classId, organization.id, languageId]),
      this.classRepository.query(statusQuery, [classId, organization.id]),
    ]);

    const counts: AssignmentCountByTypeDto[] = rawResults.map((row) => ({
      assignmentType: row.assignmentType,
      count: parseInt(row.count, 10),
    }));

    const totalAssignments = counts.reduce((sum, item) => sum + item.count, 0);

    // Parse status counts
    const statusRow = statusResults[0] || {
      total_drafts: 0,
      total_submissions: 0,
      total_completed: 0,
    };
    const statusCounts = {
      totalDrafts: parseInt(statusRow.total_drafts, 10),
      totalSubmissions: parseInt(statusRow.total_submissions, 10),
      totalCompleted: parseInt(statusRow.total_completed, 10),
    };

    return plainToInstance(ClassAssignmentCountsDto, {
      classId,
      counts,
      totalAssignments,
      statusCounts,
    });
  }

  async findAllForFiltersWithProgramCourse(
    organization: OrganizationDto,
    includeInactive: boolean = true,
  ): Promise<EnumDto[]> {
    try {
      // First get ALL classes for the organization
      const allClassesQuery = this.classRepository
        .createQueryBuilder('class')
        .where('class.organizationId = :organizationId', {
          organizationId: organization.id,
        })
        .andWhere('class.languageId = :languageId', {
          languageId: this.languageContext.getID() || 1,
        })
        .andWhere('class.deletedAt IS NULL');

      // Conditionally include inactive/archived classes based on parameter
      if (!includeInactive) {
        allClassesQuery
          .andWhere('class.active = :active', { active: true })
          .andWhere('class.archived = :archived', { archived: false });
      }

      allClassesQuery
        .select(['class.id', 'class.className'])
        .orderBy('class.className', 'ASC');

      const allClasses = await allClassesQuery.getRawMany();

      // If no classes, return empty array
      if (!allClasses || allClasses.length === 0) {
        return [];
      }

      // Now get course/program info for each class
      const results = await Promise.all(
        allClasses.map(async (classItem) => {
          const classId = parseInt(classItem.class_id);
          const className = classItem.class_className || 'Unnamed Class';

          // Get course and program info for this class (if any)
          const courseQuery = this.classRepository
            .createQueryBuilder('class')
            .leftJoin(
              'class_course',
              'classCourse',
              'classCourse.classId = class.id',
            )
            .leftJoin('course', 'course', 'course.id = classCourse.courseId')
            .leftJoin('program', 'program', 'program.id = course.programId')
            .where('class.id = :classId', { classId })
            .select(['course.courseName', 'program.programName'])
            .orderBy('program.programName', 'ASC')
            .addOrderBy('course.courseName', 'ASC')
            .limit(1);

          const courseResult = await courseQuery.getRawOne();

          return {
            class_id: classId,
            class_className: className,
            course_courseName: courseResult?.course_courseName || null,
            program_programName: courseResult?.program_programName || null,
          };
        }),
      );

      // Create display names for all classes
      const classesWithPrograms = results.map((result) => {
        const classId = result.class_id;
        const className = result.class_className || 'Unnamed Class';
        const programName = result.program_programName;
        const courseName = result.course_courseName;

        // Create combined display name: Program - Course - Class (only if program/course exist)
        let displayName = className;

        if (programName && courseName) {
          displayName = `${programName} - ${courseName} - ${className}`;
        } else if (courseName) {
          displayName = `${courseName} - ${className}`;
        } else if (programName) {
          displayName = `${programName} - ${className}`;
        }

        return {
          id: classId,
          code: displayName,
          name: displayName,
          display: displayName,
        };
      });

      // Sort by display name and return
      return classesWithPrograms.sort((a, b) =>
        a.display.localeCompare(b.display),
      );
    } catch (error) {
      console.error('Error in findAllForFiltersWithProgramCourse:', error);
      return [];
    }
  }

  /**
   * Get all students enrolled in a specific class
   */
  async findStudentsForClass(
    organization: OrganizationDto,
    classId: number,
  ): Promise<SimpleUserDto[]> {
    // First verify the class exists and user has access
    await this.findOne(organization, classId);

    const queryBuilder = this.userRepository
      .createQueryBuilder('user')
      .select([
        'user.id',
        'user.firstName',
        'user.lastName',
        'user.fullUserName',
        'userType.id',
        'userType.code',
        'userEmail.email',
        // Coach information - we'll use COALESCE to get the highest priority coach
        "COALESCE(studentClassCoach.firstName || ' ' || studentClassCoach.lastName, classCoach.firstName || ' ' || classCoach.lastName, topicCoach.firstName || ' ' || topicCoach.lastName, directCoach.firstName || ' ' || directCoach.lastName) AS coachName",
      ])
      .innerJoin('user.userType', 'userType')
      .leftJoin('user.userEmail', 'userEmail')
      // Join for student-class specific coach (highest priority)
      .leftJoin(
        'user_class_coach',
        'userClassCoach',
        'userClassCoach.userId = user.id AND userClassCoach.classId = :classId AND userClassCoach.deletedAt IS NULL',
        { classId },
      )
      .leftJoin(
        'user',
        'studentClassCoach',
        'studentClassCoach.id = userClassCoach.coachId',
      )
      // Join for class coach (second priority)
      .leftJoin('class', 'classEntity', 'classEntity.id = :classId', {
        classId,
      })
      .leftJoin('user', 'classCoach', 'classCoach.id = classEntity.coachId')
      // Join for class topic coach (third priority)
      .leftJoin('class_topic', 'classTopic', 'classTopic.classId = :classId', {
        classId,
      })
      .leftJoin('user', 'topicCoach', 'topicCoach.id = classTopic.coachId')
      // Join for direct coach-student relationship (lowest priority)
      .leftJoin(
        'user_link',
        'directCoachLink',
        'directCoachLink.fromId = user.id AND directCoachLink.userLinkTypeId = :studentCoachLinkType AND directCoachLink.userLinkStatusId = :activeLinkStatus AND (directCoachLink.expirationDate IS NULL OR directCoachLink.expirationDate > :now)',
        {
          studentCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
          now: new Date(),
        },
      )
      .leftJoin('user', 'directCoach', 'directCoach.id = directCoachLink.toId')
      .innerJoin(
        'user_link',
        'userLink',
        'userLink.fromId = user.id AND userLink.toId = :classId',
        { classId },
      )
      .innerJoin(
        'user_link_type',
        'userLinkType',
        'userLink.userLinkTypeId = userLinkType.id',
      )
      .innerJoin(
        'user_link_status',
        'userLinkStatus',
        'userLink.userLinkStatusId = userLinkStatus.id',
      )
      .where('user.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('userLinkType.code = :linkTypeCode', {
        linkTypeCode: 'STUDENT_CLASS',
      })
      .andWhere('userLinkStatus.code = :statusCode', {
        statusCode: 'ACTIVE',
      })
      .andWhere('user.deletedAt IS NULL')
      .andWhere(
        '(userLink.expirationDate IS NULL OR userLink.expirationDate > :now)',
        { now: new Date() },
      )
      .groupBy(
        'user.id, user.firstName, user.lastName, user.fullUserName, userType.id, userType.code, userEmail.email, studentClassCoach.firstName, studentClassCoach.lastName, classCoach.firstName, classCoach.lastName, topicCoach.firstName, topicCoach.lastName, directCoach.firstName, directCoach.lastName, classTopic.id',
      )
      .orderBy('user.firstName', 'ASC')
      .addOrderBy('user.lastName', 'ASC');

    const students = await queryBuilder.getRawMany();

    // Deduplicate students by ID (multiple joins can create duplicates)
    const uniqueStudentsMap = new Map();
    students.forEach((student: any) => {
      const studentId = student.user_id;
      if (!uniqueStudentsMap.has(studentId)) {
        uniqueStudentsMap.set(studentId, student);
      }
    });

    return Array.from(uniqueStudentsMap.values()).map((student: any) =>
      plainToInstance(
        SimpleUserDto,
        {
          id: student.user_id,
          firstName: student.user_firstName,
          lastName: student.user_lastName,
          fullUserName: student.user_fullUserName,
          suffix: student.user_suffix || '',
          email: student.userEmail_email || '',
          coachName: student.coachName || null,
        },
        {
          excludeExtraneousValues: true,
        },
      ),
    );
  }

  async getClassName(classId: number): Promise<string> {
    const classEntity = await this.classRepository.findOne({
      select: ['id', 'className'],
      where: { id: classId },
      withDeleted: true,
    });

    return classEntity?.className || 'N/A';
  }

  /**
   * Check if a class is in a subscription program
   * Optimized to use isSubscriptionProgram column instead of JOIN queries
   */
  async isClassInSubscriptionProgram(
    organization: OrganizationDto,
    classId: number,
  ): Promise<boolean> {
    // Use query builder to avoid TypeORM's DISTINCT query issues with select + relations
    const result = await this.classRepository
      .createQueryBuilder('class')
      .select('class.isSubscriptionProgram', 'isSubscriptionProgram')
      .where('class.id = :classId', { classId })
      .andWhere('class.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('class.deletedAt IS NULL')
      .getRawOne();
    return result?.isSubscriptionProgram ?? false;
  }

  /**
   * Check if a class is in a subscription program using JOIN query
   * Used for recalculation when course relationships change
   */
  private async isClassInSubscriptionProgramUsingJoin(
    organization: OrganizationDto,
    classId: number,
  ): Promise<boolean> {
    const result = await this.dataSource.query(
      `
      SELECT COUNT(*) as count
      FROM ${DB_TABLES.CLASS} c
      INNER JOIN ${DB_TABLES.CLASS_COURSE} cc ON cc."classId" = c.id
      INNER JOIN ${DB_TABLES.COURSE} co ON co.id = cc."courseId"
      INNER JOIN ${DB_TABLES.PROGRAM} p ON p.id = co."programId"
      WHERE c.id = $1
        AND c."organizationId" = $2
        AND c."deletedAt" IS NULL
        AND p.subscription = true
        AND co."deletedAt" IS NULL
        AND p."deletedAt" IS NULL
      `,
      [classId, organization.id],
    );
    return parseInt(result[0]?.count || '0', 10) > 0;
  }

  /**
   * Update class subscription status and cascade to class topics and assignments
   */
  async updateClassSubscriptionStatus(
    classId: number,
    organization: OrganizationDto,
  ): Promise<void> {
    // Check if class is in subscription program using JOIN query
    const isSubscription = await this.isClassInSubscriptionProgramUsingJoin(
      organization,
      classId,
    );

    // Update class isSubscriptionProgram column
    await this.classRepository.update(
      { id: classId },
      { isSubscriptionProgram: isSubscription },
    );

    // Cascade update to class topics
    await this.updateClassTopicsSubscriptionStatus(classId, isSubscription);

    // Cascade update to assignments
    await this.updateAssignmentsSubscriptionStatus(classId, isSubscription);
  }

  /**
   * Update isSubscriptionProgram for all class topics of a class
   */
  private async updateClassTopicsSubscriptionStatus(
    classId: number,
    isSubscription: boolean,
  ): Promise<void> {
    await this.dataSource.query(
      `
      UPDATE ${DB_TABLES.CLASS_TOPIC}
      SET "isSubscriptionProgram" = $1
      WHERE "classId" = $2
        AND "deletedAt" IS NULL
      `,
      [isSubscription, classId],
    );
  }

  /**
   * Update isSubscriptionProgram for all assignments of a class
   */
  private async updateAssignmentsSubscriptionStatus(
    classId: number,
    isSubscription: boolean,
  ): Promise<void> {
    await this.dataSource.query(
      `
      UPDATE ${DB_TABLES.ASSIGNMENT} a
      SET "isSubscriptionProgram" = $1
      FROM ${DB_TABLES.CLASS_TOPIC} ct
      WHERE a."classTopicId" = ct.id
        AND ct."classId" = $2
        AND a."deletedAt" IS NULL
        AND ct."deletedAt" IS NULL
      `,
      [isSubscription, classId],
    );
  }

  /**
   * Get program IDs for a class
   */
  private async getClassProgramIds(
    organization: OrganizationDto,
    classId: number,
  ): Promise<number[]> {
    const results = await this.classCourseRepository
      .createQueryBuilder('cc')
      .innerJoin('cc.course', 'course')
      .innerJoin('course.program', 'program')
      .select('DISTINCT program.id', 'programId')
      .where('cc.class = :classId', { classId })
      .andWhere('cc.organization = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('course.program IS NOT NULL')
      .andWhere('course.deletedAt IS NULL')
      .getRawMany();

    return results
      .map((row) => Number(row.programId))
      .filter((id) => id && !isNaN(id));
  }

  /**
   * Check if a user has an active subscription in an organization
   * A subscription grants access to ALL subscription programs in that organization
   */
  async hasActiveSubscription(
    userId: number,
    organizationId: number,
  ): Promise<boolean> {
    const count = await this.userSubscriptionRepository
      .createQueryBuilder('us')
      .where('us.userId = :userId', { userId })
      .andWhere('us.organizationId = :organizationId', { organizationId })
      .andWhere('us.status IN (:...statuses)', {
        statuses: [SubscriptionStatus.ACTIVE, SubscriptionStatus.TRIALING],
      })
      .andWhere('us.currentPeriodEnd > :now', { now: new Date() })
      .getCount();

    return count > 0;
  }

  /**
   * Get all classes in subscription programs (regardless of enrollment or subscription status)
   * Users should be able to see subscription classes for browsing, but access control
   * is enforced at the assignment level (isFree flag and subscription check)
   * Optimized to use isSubscriptionProgram column instead of JOIN queries
   */
  async findAllSubscriptionProgramClasses(
    organization: OrganizationDto,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<PageDto<ClassDto>> {
    const queryBuilder = this.classRepository.createQueryBuilder('class');

    queryBuilder
      .leftJoinAndSelect('class.smallPicture', 'smallPicture')
      .leftJoinAndSelect('class.rubricName', 'rubricName')
      .innerJoinAndSelect('class.classType', 'classType')
      .leftJoin(
        'bookmark',
        'bookmark',
        `bookmark.bookmarkRelationId = class.id AND bookmark.userId = :user AND bookmark.bookmarkTypeId = (SELECT id FROM ${DB_TABLES.BOOKMARK_TYPE} WHERE code = :bookmarkType)`,
        {
          user: this.userContext.getID(true),
          bookmarkType: BOOKMARK_TYPE.CLASSES,
        },
      )
      .leftJoin('bookmark.bookmarkType', 'bookmarkType')
      .addSelect('bookmark.id', 'bookmarkId')
      .where('class.organizationId = :organization', {
        organization: organization.id,
      })
      .andWhere('class.languageId = :lang', {
        lang: this.languageContext.getID(),
      })
      .andWhere('class.isSubscriptionProgram = :isSubscription', {
        isSubscription: true,
      })
      .andWhere('class.active = :active', { active: true });

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        'class.className ILIKE :search OR class.description ILIKE :search',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    queryBuilder
      .orderBy(`class.${CLASS_SORT_TYPE.ORDER}`, pageOptionsDto.order)
      .addOrderBy('class.createdAt', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities: classes, raw } = await queryBuilder.getRawAndEntities();

    // Get classCourses for each class
    const entities = await Promise.all(
      classes.map(async (entity, index) => {
        const classCourses = await this.classCourseService.findAllForClass(
          organization,
          entity.id,
        );

        return {
          ...(await this.prepareClassImages(entity)),
          bookmarkId: raw[index].bookmarkId,
          classCourses,
          documents: await this.documentService.getDocumentsForClass(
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
      ClassDto,
      plainToInstance(ClassDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }
}
