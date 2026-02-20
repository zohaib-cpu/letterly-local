import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { PageMetaDto } from 'src/common/dto/page-meta.dto';
import { PageOptionsDto } from 'src/common/dto/page-options.dto';
import { PageFetchWithSearchDto } from 'src/common/dto/page-fetch-with-search.dto';
import { PageDto } from 'src/common/dto/page.dto';
import { OrganizationDto } from 'src/organizations/dto/organization/organization.dto';
import { CourseDto } from 'src/programs/dto/course/course.dto';
import { Course } from 'src/programs/entities/course.entity';
import { QueryRunner, Repository } from 'typeorm';
import { COURSE_CLASS_SELECTOR } from '../constants/course-class-selector.constant';
import { EnumDto } from '../../common/dto/enum.dto';
import { CreateCourseDto } from '../dto/course/create-course.dto';
import { Organization } from '../../organizations/entities/organization.entity';
import { Program } from '../entities/program.entity';
import { Language } from '../../languages/entities/language.entity';
import { UpdateCourseDto } from '../dto/course/update-course.dto';
import { ClassCourseService } from './class-course.service';
import { Classes } from '../../classes/entities/classes.entity';
import { CourseSearchDto } from '../dto/course/course-search.dto';
import { FilterCoursesDto } from '../../common/dto/dynamic-filters/filter-courses.dto';
import { LanguageContext } from '../../languages/services/language-context.service';
import { DocumentDto } from '../../documents/dto/document/document.dto';
import { DocumentService } from '../../documents/services/document/document.service';
import { DOCUMENT_ACCESS_PERMISSION } from '../../documents/constants/document-access-permission.constant';
import { DOCUMENT_LINK_ID_TYPE } from '../../documents/constants/document-link-id-type.constant';
import { Document } from '../../documents/entities/document.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private readonly coursesRepository: Repository<Course>,
    @Inject(forwardRef(() => ClassCourseService))
    private readonly classCourseService: ClassCourseService,
    private readonly languageContext: LanguageContext,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
  ) {}

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: PageFetchWithSearchDto,
    active?: boolean,
    programId?: number[],
  ): Promise<PageDto<CourseDto>> {
    const queryBuilder = this.coursesRepository
      .createQueryBuilder('course')
      .innerJoinAndSelect('course.organization', 'organization')
      .innerJoinAndSelect('course.program', 'program')
      .where(
        'course.organizationId = :organizationId AND course.purchasable = :purchasable',
        {
          organizationId: organization.id,
          purchasable: true,
        },
      )
      .andWhere('course.owningCourse IS NULL')
      .orderBy('course.order', pageOptionsDto.order)
      .addOrderBy('course.courseName', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (active !== undefined) {
      queryBuilder.andWhere('course.active = :active', { active });
    }

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('course.courseName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    if (programId) {
      if (Array.isArray(programId)) {
        queryBuilder.andWhere('course.programId IN (:...programIds)', {
          programIds: programId,
        });
      } else {
        queryBuilder.andWhere('course.programId = :programId', {
          programId: programId,
        });
      }
    }

    queryBuilder
      .leftJoinAndSelect(
        'course.classCourses',
        'classCourses',
        'course.classSelector IN (:...selectors)',
        {
          selectors: [
            COURSE_CLASS_SELECTOR.SELECT_ONE,
            COURSE_CLASS_SELECTOR.SELECT_MORE_THAN_ONE,
          ],
        },
      )
      .leftJoinAndSelect(
        'classCourses.class',
        'class',
        'course.classSelector IN (:...selectors) AND class.purchasable = :purchasable AND class.closed = false AND class.archived = false',
        {
          selectors: [
            COURSE_CLASS_SELECTOR.SELECT_ONE,
            COURSE_CLASS_SELECTOR.SELECT_MORE_THAN_ONE,
          ],
          purchasable: true,
        },
      );

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const courses: CourseDto[] = [];

    for await (const course of entities) {
      courses.push({
        ...course,
        classSelectorName: course.classSelectorName,
        subCourses: await this.findSubCourses(course, pageOptionsDto, active),
      });
    }

    return new PageDto(
      CourseDto,
      plainToInstance(CourseDto, courses, { excludeExtraneousValues: true }),
      new PageMetaDto({ itemCount, pageOptionsDto }),
    );
  }

  async findAllForAdmin(
    organization: OrganizationDto,
    pageOptionsDto: CourseSearchDto,
  ): Promise<PageDto<CourseDto>> {
    const queryBuilder = this.coursesRepository
      .createQueryBuilder('course')
      .innerJoinAndSelect('course.organization', 'organization')
      .where('course.organizationId = :organizationId ', {
        organizationId: organization.id,
      })
      .leftJoinAndSelect('course.classCourses', 'classCourses')
      .leftJoinAndSelect('classCourses.class', 'class')
      .innerJoinAndSelect('course.language', 'language')
      .innerJoinAndSelect('course.program', 'program')
      .leftJoinAndSelect('course.owningCourse', 'owningCourse')
      .orderBy('course.order', pageOptionsDto.order)
      .addOrderBy('course.courseName', pageOptionsDto.order)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('course.courseName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    if (pageOptionsDto.programId) {
      if (Array.isArray(pageOptionsDto.programId)) {
        queryBuilder.andWhere('course.programId IN (:...programIds)', {
          programIds: pageOptionsDto.programId,
        });
      } else {
        queryBuilder.andWhere('course.programId = :programId', {
          programId: pageOptionsDto.programId,
        });
      }
    }

    if (pageOptionsDto.languageId) {
      if (Array.isArray(pageOptionsDto.languageId)) {
        queryBuilder.andWhere('course.languageId IN (:...languageIds)', {
          languageIds: pageOptionsDto.languageId,
        });
      } else {
        queryBuilder.andWhere('course.languageId = :languageId', {
          languageId: pageOptionsDto.languageId,
        });
      }
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const courses: CourseDto[] = [];

    for await (const course of entities) {
      courses.push({
        ...course,
        classSelectorName: course.classSelectorName,
        subCourses: await this.findSubCoursesForAdmin(course, pageOptionsDto),
      });
    }

    return new PageDto(
      CourseDto,
      plainToInstance(CourseDto, courses, { excludeExtraneousValues: true }),
      new PageMetaDto({ itemCount, pageOptionsDto }),
    );
  }

  private async findSubCourses(
    course: Course,
    pageOptionsDto: PageOptionsDto,
    active?: boolean,
  ): Promise<CourseDto[]> {
    const queryBuilder = this.coursesRepository
      .createQueryBuilder('course')
      .innerJoinAndSelect('course.organization', 'organization')
      .where('course.organizationId = :organizationId', {
        organizationId: course.organization.id,
      })
      .andWhere('course.owningCourseId = :owningCourseId', {
        owningCourseId: course.id,
      })

      .orderBy('course.order', pageOptionsDto.order)
      .addOrderBy('course.courseName', pageOptionsDto.order);

    if (active !== undefined) {
      queryBuilder.andWhere('course.active = :active', { active });
    }

    queryBuilder
      .leftJoinAndSelect(
        'course.classCourses',
        'classCourses',
        'course.classSelector IN (:...selectors)',
        {
          selectors: [
            COURSE_CLASS_SELECTOR.SELECT_ONE,
            COURSE_CLASS_SELECTOR.SELECT_MORE_THAN_ONE,
          ],
        },
      )
      .leftJoinAndSelect(
        'classCourses.class',
        'class',
        'course.classSelector IN (:...selectors) AND class.active = :active AND class.closed = false AND class.archived = false',
        {
          selectors: [
            COURSE_CLASS_SELECTOR.SELECT_ONE,
            COURSE_CLASS_SELECTOR.SELECT_MORE_THAN_ONE,
          ],
          active: true,
          today: new Date(),
        },
      );

    const { entities } = await queryBuilder.getRawAndEntities();
    const courses: CourseDto[] = [];

    for await (const course of entities) {
      courses.push({
        ...course,
        classSelectorName: course.classSelectorName,
        subCourses: [],
      });
    }

    return courses.map((subCourse) =>
      plainToInstance(CourseDto, subCourse, { excludeExtraneousValues: true }),
    );
  }

  private async findSubCoursesForAdmin(
    course: Course,
    pageOptionsDto: PageOptionsDto,
  ): Promise<CourseDto[]> {
    const queryBuilder = this.coursesRepository
      .createQueryBuilder('course')
      .innerJoinAndSelect('course.organization', 'organization')
      .where('course.organizationId = :organizationId', {
        organizationId: course.organization.id,
      })
      .andWhere('course.owningCourseId = :owningCourseId', {
        owningCourseId: course.id,
      })
      .innerJoinAndSelect('course.language', 'language')
      .innerJoinAndSelect('course.program', 'program')
      .orderBy('course.order', pageOptionsDto.order)
      .addOrderBy('course.courseName', pageOptionsDto.order);

    queryBuilder
      .leftJoinAndSelect('course.classCourses', 'classCourses')
      .leftJoinAndSelect('classCourses.class', 'class');

    const { entities } = await queryBuilder.getRawAndEntities();
    const courses: CourseDto[] = [];

    for await (const course of entities) {
      courses.push({
        ...course,
        classSelectorName: course.classSelectorName,
        subCourses: await this.findSubCourses(course, pageOptionsDto),
        program: course.program,
      });
    }

    return courses.map((subCourse) =>
      plainToInstance(CourseDto, subCourse, { excludeExtraneousValues: true }),
    );
  }

  async findOne(
    organization: OrganizationDto,
    id: number,
    active?: boolean,
    queryRunner?: QueryRunner,
  ): Promise<CourseDto> {
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.coursesRepository.manager.connection.createQueryRunner();
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      const course = await queryRunner.manager.findOne(Course, {
        where: {
          id,
          organization: { id: organization.id },
          active,
        },
        relations: [
          'organization',
          'classCourses',
          'language',
          'classCourses.class',
          'classCourses.class.classTopics',
        ],
      });

      if (!course) {
        throw new NotFoundException(
          `Course with ID "${id}" not found or is not active`,
        );
      }

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return plainToInstance(CourseDto, course, {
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

  async findAllForFilters(): Promise<EnumDto[]> {
    const enumDtos = Object.keys(COURSE_CLASS_SELECTOR)
      .filter((v) => isNaN(Number(v)))
      .map((key) => {
        return {
          id: COURSE_CLASS_SELECTOR[key],
          code: key,
          name:
            key.replace(/_/g, ' ').toLowerCase().charAt(0).toUpperCase() +
            key.replace(/_/g, ' ').toLowerCase().slice(1),
          display:
            key.replace(/_/g, ' ').toLowerCase().charAt(0).toUpperCase() +
            key.replace(/_/g, ' ').toLowerCase().slice(1),
        };
      });

    return enumDtos;
  }

  async findAllCoursesForFilters(
    organization: OrganizationDto,
    pageOptionsDto: FilterCoursesDto,
  ): Promise<EnumDto[]> {
    const queryBuilder = this.coursesRepository
      .createQueryBuilder('course')
      .where('course.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('course.purchasable = :purchasable', {
        purchasable: true,
      })
      .orderBy('course.order', 'ASC')
      .addOrderBy('course.courseName', 'ASC');

    if (pageOptionsDto.search) {
      queryBuilder.andWhere('course.courseName ILIKE :search', {
        search: `%${pageOptionsDto.search}%`,
      });
    }

    if (pageOptionsDto.programId) {
      if (Array.isArray(pageOptionsDto.programId)) {
        queryBuilder.andWhere('course.programId IN (:...programIds)', {
          programIds: pageOptionsDto.programId,
        });
      } else {
        queryBuilder.andWhere('course.programId = :programId', {
          programId: pageOptionsDto.programId,
        });
      }
    }

    const courses = await queryBuilder.getMany();

    return courses.map((course) => ({
      id: course.id,
      name: course.courseName,
      display: course.courseName,
    }));
  }

  async getCoursesCount(organization?: OrganizationDto): Promise<number> {
    if (organization) {
      return await this.coursesRepository.count({
        where: { organization: { id: organization.id } },
      });
    }

    return await this.coursesRepository.count();
  }

  // Admin area
  async create(
    organization: OrganizationDto,
    courseDto: CreateCourseDto,
    files?: {
      largePicture?: Express.Multer.File[];
    },
  ): Promise<CourseDto> {
    const queryRunner =
      this.coursesRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const course = new Course();

      Object.assign(course, courseDto);

      course.organization = { id: organization.id } as Organization;

      course.language = {
        id: courseDto.languageId || this.languageContext.getLanguage().id,
      } as Language;

      course.program = { id: courseDto.programId } as Program;

      if (courseDto.classIds !== undefined && courseDto.classIds !== null) {
        for (const classId of courseDto.classIds) {
          if (
            !(await queryRunner.manager.getRepository(Classes).exists({
              where: { id: classId },
            }))
          ) {
            throw new NotFoundException(`Class with ID "${classId}" not found`);
          }
        }
      }

      const pictures: {
        largePicture?: DocumentDto;
      } = {};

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
          DOCUMENT_LINK_ID_TYPE.OWNER,
          course.id,
          null,
          queryRunner,
        );
      }

      if (pictures.largePicture) {
        course.largePicture = {
          id: pictures.largePicture.id,
        } as unknown as Document;
      }

      const courseEntity = await this.coursesRepository.save(course);

      if (courseDto.classIds !== undefined && courseDto.classIds !== null) {
        await this.classCourseService.assignClassesToCourse(
          organization.id,
          courseEntity.id,
          courseDto.classIds,
          queryRunner,
        );
      }

      await queryRunner.commitTransaction();

      return plainToInstance(CourseDto, courseEntity, {
        excludeExtraneousValues: true,
      });
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async update(
    organization: OrganizationDto,
    id: number,
    courseDto: UpdateCourseDto,
    files?: {
      largePicture?: Express.Multer.File[];
    },
  ): Promise<CourseDto> {
    const queryRunner =
      this.coursesRepository.manager.connection.createQueryRunner('master');

    const course = await this.coursesRepository.findOne({
      where: { id, organization: { id: organization.id } },
      relations: ['largePicture'],
    });

    const pictures: {
      largePicture?: DocumentDto;
    } = {};

    if (!course) {
      throw new NotFoundException(
        `Course with ID "${id}" not found or is not active`,
      );
    }

    if (courseDto.classIds !== null && courseDto.classIds !== undefined) {
      for (const classId of courseDto.classIds) {
        if (
          !(await queryRunner.manager.getRepository(Classes).exists({
            where: { id: classId },
          }))
        ) {
          throw new NotFoundException(`Class with ID "${classId}" not found`);
        }
      }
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
        DOCUMENT_LINK_ID_TYPE.OWNER,
        course.id,
        null,
        queryRunner,
      );
    }

    if (pictures.largePicture) {
      course.largePicture = {
        id: pictures.largePicture.id,
      } as Document;
    }

    delete courseDto?.largePicture;

    // Update course properties
    Object.assign(course, courseDto);

    if (courseDto.programId !== null && courseDto.programId !== undefined) {
      course.program = { id: courseDto.programId } as Program;
    }

    if (courseDto.classIds !== undefined) {
      await this.classCourseService.assignClassesToCourse(
        organization.id,
        course.id,
        courseDto.classIds,
      );
    }

    const updatedCourse = await this.coursesRepository.save(course);

    return plainToInstance(
      CourseDto,
      await this.findOne(organization, updatedCourse.id, undefined),
      {
        excludeExtraneousValues: true,
      },
    );
  }

  async delete(organization: OrganizationDto, id: number): Promise<void> {
    const course = await this.coursesRepository.findOne({
      where: { id, organization: { id: organization.id } },
    });

    if (!course) {
      throw new NotFoundException(
        `Course with ID "${id}" not found or is not active`,
      );
    }

    await this.coursesRepository.softDelete(course.id);
  }
}
