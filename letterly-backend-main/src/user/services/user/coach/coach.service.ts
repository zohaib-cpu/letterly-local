import { AttributeType } from '@aws-sdk/client-cognito-identity-provider';
import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { Brackets, Repository } from 'typeorm';
import { CognitoService } from '../../../../aws/services/cognito.service';
import { ClassTopicService } from '../../../../classes/services/class-topic.service';
import { ClassService } from '../../../../classes/services/classes.service';
import { FilterCoachesDto } from '../../../../common/dto/dynamic-filters/filter-coaches.dto';
import { PageMetaDto } from '../../../../common/dto/page-meta.dto';
import { PageDto } from '../../../../common/dto/page.dto';
import { City } from '../../../../common/entities/city.entity';
import { Country } from '../../../../common/entities/country.entity';
import { PostalCode } from '../../../../common/entities/postal-code.entity';
import { StateProvince } from '../../../../common/entities/state-province.entity';
import { DB_TABLES } from '../../../../config/db-tables';
import { DocumentService } from '../../../../documents/services/document/document.service';
import { generateCognitoUsername } from '../../../../helpers/string';
import { OrganizationDto } from '../../../../organizations/dto/organization/organization.dto';
import { Organization } from '../../../../organizations/entities/organization.entity';
import { USER_LINK_STATUS } from '../../../constants/user-link-status.constant';
import { USER_LINK_TYPE } from '../../../constants/user-link-type.constant';
import { USER_TYPE } from '../../../constants/user-type.constant';
import { CoachFetchDto } from '../../../dto/coach/coach-fetch.dto';
import { CoachStudentFetchDto } from '../../../dto/coach/coach-student-fetch.dto';
import { AdminCoachStudentDto } from '../../../dto/coach/coach-student.dto';
import { AdminCoachDto } from '../../../dto/coach/coach.dto';
import { CreateCoachDto } from '../../../dto/coach/create-coach.dto';
import { UpdateCoachDto } from '../../../dto/coach/update-coach.dto';
import { UserEducationalBackground } from '../../../entities/user-educational-backgrund.entity';
import { UserEmail } from '../../../entities/user-email.entity';
import { UserLinkStatus } from '../../../entities/user-link-status.entity';
import { UserPhone } from '../../../entities/user-phone.entity';
import { UserType } from '../../../entities/user-type.entity';
import { User } from '../../../entities/user.entity';

@Injectable()
export class CoachService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService,
    @Inject(forwardRef(() => ClassTopicService))
    private readonly classTopicService: ClassTopicService,
    @Inject(forwardRef(() => ClassService))
    private readonly classService: ClassService,
    private readonly cognitoService: CognitoService,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
  ) {}

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: CoachFetchDto,
  ): Promise<any> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder.leftJoinAndSelect('user.userType', 'userType');
    queryBuilder.leftJoinAndSelect('user.userPhone', 'userPhone');
    queryBuilder.leftJoinAndSelect('user.userEmail', 'userEmail');
    queryBuilder.leftJoin('user.organization', 'organization');
    queryBuilder.leftJoinAndSelect('user.city', 'city');
    queryBuilder.leftJoinAndSelect('user.stateProvince', 'stateProvince');
    queryBuilder.leftJoinAndSelect('user.country', 'country');
    queryBuilder.leftJoinAndSelect('user.postalCode', 'postalCode');
    queryBuilder.leftJoinAndSelect(
      'user.userEducationalBackground',
      'userEducationalBackground',
    );
    queryBuilder.leftJoin('class', 'class', 'class.coachId = user.id');
    queryBuilder.leftJoin(
      'class_topic',
      'classTopic',
      'classTopic.classId = class.id',
    );

    queryBuilder.where('userType.id = :userTypeId', {
      userTypeId: USER_TYPE.COACH,
    });

    queryBuilder.andWhere('user.organizationId = :organizationId', {
      organizationId: organization.id,
    });

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        '(user.firstName ILIKE :search OR user.middleName ILIKE :search OR user.lastName ILIKE :search OR user.fullUserName ILIKE :search OR "userEmail"."email" ILIKE :search OR "userPhone"."phoneNumber" ILIKE :search)',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    if (pageOptionsDto.classIds) {
      if (Array.isArray(pageOptionsDto.classIds)) {
        queryBuilder.andWhere('class.id IN (:...classIds)', {
          classIds: pageOptionsDto.classIds,
        });
      } else {
        queryBuilder.andWhere('class.id = :classId', {
          classId: pageOptionsDto.classIds,
        });
      }
    }

    if (pageOptionsDto.classId) {
      if (Array.isArray(pageOptionsDto.classId)) {
        queryBuilder.andWhere('class.id IN (:...classIds)', {
          classIds: pageOptionsDto.classId,
        });
      } else {
        queryBuilder.andWhere('class.id = :classId', {
          classId: pageOptionsDto.classId,
        });
      }
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const entitiesPrepared = await Promise.all(
      entities.map(async (entity) => {
        return {
          ...entity,
          classes: await this.classService.getClassesForCoach(
            organization,
            entity.id,
          ),
          classTopics: await this.classTopicService.getClassTopicsForCoach(
            organization,
            entity.id,
          ),
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      AdminCoachDto,
      plainToInstance(AdminCoachDto, entitiesPrepared, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  // This is used for Coach Students A12 view where we have coach context
  async findAllStudents(
    coachId: number,
    organization: OrganizationDto,
    pageOptionsDto: CoachStudentFetchDto,
  ): Promise<PageDto<AdminCoachStudentDto>> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder.leftJoinAndSelect('user.userType', 'userType');
    queryBuilder.leftJoinAndSelect('user.userEmail', 'userEmail');
    queryBuilder.leftJoinAndSelect('user.userLinkStatus', 'userLinkStatus');

    // Set parameters for the query
    queryBuilder
      .setParameter('coachLinkType', USER_LINK_TYPE.STUDENT_COACH)
      .setParameter('classLinkType', USER_LINK_TYPE.STUDENT_CLASS)
      .setParameter('classTopicLinkType', USER_LINK_TYPE.STUDENT_CLASS_TOPIC)
      .setParameter('linkStatus', USER_LINK_STATUS.ACTIVE)
      .setParameter('expiryDate', new Date())
      .setParameter('coachId', coachId);

    // Direct student-coach relationship
    queryBuilder
      .leftJoin(
        'user_link',
        'user_link_coach',
        `user.id = user_link_coach.fromId AND user_link_coach.userLinkTypeId = :coachLinkType AND user_link_coach.userLinkStatusId = :linkStatus AND (user_link_coach.expirationDate IS NULL OR user_link_coach.expirationDate > :expiryDate)`,
      )
      .leftJoinAndSelect(
        'user',
        'directCoach',
        'user_link_coach.toId = directCoach.id',
      );

    // First join student-class topic links
    queryBuilder
      .leftJoin(
        'user_link',
        'user_link_class_topic',
        'user.id = user_link_class_topic.fromId AND user_link_class_topic.userLinkTypeId = :classTopicLinkType AND user_link_class_topic.userLinkStatusId = :linkStatus AND (user_link_class_topic.expirationDate IS NULL OR user_link_class_topic.expirationDate > :expiryDate)',
      )
      .leftJoinAndSelect(
        'class_topic',
        'classTopic',
        'user_link_class_topic.toId = classTopic.id',
      );

    // Then join classes directly from class topics to ensure proper parent-child relationship
    queryBuilder.leftJoinAndSelect(
      'class',
      'class',
      'classTopic.classId = class.id',
    );

    // Join user_class_coach for student-specific class coach assignments
    queryBuilder.leftJoinAndSelect(
      'user_class_coach',
      'userClassCoach',
      'userClassCoach.userId = user.id AND userClassCoach.classId = class.id AND userClassCoach.deletedAt IS NULL',
    );

    queryBuilder
      .where('userType.id = :userTypeId', {
        userTypeId: USER_TYPE.STUDENT,
      })
      .andWhere('user.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere(
        new Brackets((qb) => {
          // Priority order:
          // 1. Student-Class Coach (from user_class_coach table)
          qb.where('userClassCoach.coachId = :coachId');
          // 2. Class Coach (if no specific student-class coach)
          qb.orWhere(
            'userClassCoach.coachId IS NULL AND class.coachId = :coachId',
          );
          // 3. Lesson/ClassTopic Coach (if no class coach)
          qb.orWhere(
            'userClassCoach.coachId IS NULL AND class.coachId IS NULL AND classTopic.coachId = :coachId',
          );
          // 4. User-assigned coach from user_link (if no class or lesson coach)
          qb.orWhere(
            'userClassCoach.coachId IS NULL AND class.coachId IS NULL AND classTopic.coachId IS NULL AND directCoach.id = :coachId',
          );
        }),
      );

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        '(user.firstName ILIKE :search OR user.middleName ILIKE :search OR user.lastName ILIKE :search OR user.fullUserName ILIKE :search OR userEmail.email ILIKE :search)',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const { entities, raw } = await queryBuilder.getRawAndEntities();
    const itemCount = await queryBuilder.getCount();

    const entitiesPrepared = await Promise.all(
      entities.map(async (entity) => {
        // Group all rows for this student
        const studentRows = raw.filter((data) => data.user_id === entity.id);

        // Initialize relationships array
        const relationships = [];

        // Track which lessons are already assigned to relationships
        const assignedLessonIds = new Set();

        // 1. Student-Class Coach relationships (highest priority)
        const studentClassCoachClasses = [];
        const studentClassCoachLessons = [];

        // Find classes with student-class-coach assignments
        const studentClassCoachClassIds = new Set();
        studentRows.forEach((row) => {
          if (Number(row.userClassCoach_coachId) === coachId && row.class_id) {
            studentClassCoachClassIds.add(row.class_id);
            if (
              row.class_className &&
              !studentClassCoachClasses.includes(row.class_className)
            ) {
              studentClassCoachClasses.push(row.class_className);
            }
          }
        });

        // Find lessons in these classes where the coach is the specific student-class coach
        studentRows.forEach((row) => {
          if (
            row.classTopic_id &&
            studentClassCoachClassIds.has(row.class_id) &&
            !assignedLessonIds.has(row.classTopic_id)
          ) {
            studentClassCoachLessons.push(row.classTopic_title);
            assignedLessonIds.add(row.classTopic_id);
          }
        });

        // Only add the relationship if there are classes or lessons
        if (
          studentClassCoachClasses.length > 0 ||
          studentClassCoachLessons.length > 0
        ) {
          relationships.push({
            type: 'Student-Class Assigned Coach',
            colorKey: 'student-class-coach',
            classes: studentClassCoachClasses,
            lessons: studentClassCoachLessons,
          });
        }

        // 2. Class Coach relationships (second priority)
        const classCoachClasses = [];
        const classCoachLessons = [];

        // Find classes where the coach is the class coach
        const classCoachClassIds = new Set();
        studentRows.forEach((row) => {
          if (Number(row.class_coachId) === coachId && row.class_id) {
            classCoachClassIds.add(row.class_id);
            if (
              row.class_className &&
              !classCoachClasses.includes(row.class_className)
            ) {
              classCoachClasses.push(row.class_className);
            }
          }
        });

        // Find lessons in these classes where the coach is the class coach
        // but only if the lesson hasn't already been assigned
        studentRows.forEach((row) => {
          if (
            row.classTopic_id &&
            classCoachClassIds.has(row.class_id) &&
            !assignedLessonIds.has(row.classTopic_id)
          ) {
            classCoachLessons.push(row.classTopic_title);
            assignedLessonIds.add(row.classTopic_id);
          }
        });

        // Only add the relationship if there are classes or lessons
        if (classCoachClasses.length > 0 || classCoachLessons.length > 0) {
          relationships.push({
            type: 'Class Coach',
            colorKey: 'class-coach',
            classes: classCoachClasses,
            lessons: classCoachLessons,
          });
        }

        // 3. Lesson Coach relationships (third priority)
        const lessonCoachLessons = [];
        const lessonCoachClasses = new Set(); // Track the parent classes of lessons

        // Find lessons where the coach is the lesson coach
        // but only if the lesson hasn't already been assigned
        studentRows.forEach((row) => {
          if (
            Number(row.classTopic_coachId) === coachId &&
            row.classTopic_id &&
            !assignedLessonIds.has(row.classTopic_id)
          ) {
            lessonCoachLessons.push(row.classTopic_title);
            assignedLessonIds.add(row.classTopic_id);

            // Add the parent class name to the set if it exists
            if (
              row.class_className &&
              !lessonCoachClasses.has(row.class_className)
            ) {
              lessonCoachClasses.add(row.class_className);
            }
          }
        });

        // Only add the relationship if there are lessons
        if (lessonCoachLessons.length > 0) {
          relationships.push({
            type: 'Lesson Coach',
            colorKey: 'lesson-coach',
            classes: Array.from(lessonCoachClasses),
            lessons: lessonCoachLessons,
          });
        }

        // 4. Direct coach relationship (lowest priority)
        // This is still a valid relationship, just with lowest priority
        const directCoachClasses = [];
        const directCoachLessons = [];

        // If the coach is directly assigned to the student
        const isDirectCoach = studentRows.some(
          (row) => Number(row.directCoach_id) === coachId,
        );

        if (isDirectCoach) {
          // Find classes that the student is enrolled in that haven't been assigned to higher priority relationships
          studentRows.forEach((row) => {
            if (
              row.class_id &&
              row.class_className &&
              !studentClassCoachClassIds.has(row.class_id) &&
              !classCoachClassIds.has(row.class_id) &&
              !directCoachClasses.includes(row.class_className)
            ) {
              directCoachClasses.push(row.class_className);
            }

            // Find lessons that haven't been assigned to higher priority relationships
            if (
              row.classTopic_id &&
              row.classTopic_title &&
              !assignedLessonIds.has(row.classTopic_id)
            ) {
              directCoachLessons.push(row.classTopic_title);
              assignedLessonIds.add(row.classTopic_id);
            }
          });

          // Always add the direct coach relationship if we have a direct coach link,
          // even if there are no specific classes or lessons
          relationships.push({
            type: 'User Assigned Coach',
            colorKey: 'user-assigned',
            classes: directCoachClasses,
            lessons: directCoachLessons,
          });
        }

        return {
          id: entity.id,
          firstName: entity.firstName,
          lastName: entity.lastName,
          fullUserName: entity.fullUserName,
          middleName: entity.middleName,
          email: entity.userEmail.email,
          relationships,
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      AdminCoachStudentDto,
      plainToInstance(AdminCoachStudentDto, entitiesPrepared, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllFilters(
    organization: OrganizationDto,
    pageOptionsDto?: FilterCoachesDto,
  ): Promise<PageDto<AdminCoachDto>> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder.leftJoinAndSelect('user.userType', 'userType');

    queryBuilder.leftJoinAndSelect('user.userPhone', 'userPhone');
    queryBuilder.leftJoinAndSelect('user.userEmail', 'userEmail');
    queryBuilder.leftJoinAndSelect('user.organization', 'organization');
    queryBuilder.leftJoinAndSelect('user.city', 'city');
    queryBuilder.leftJoinAndSelect('user.stateProvince', 'stateProvince');
    queryBuilder.leftJoinAndSelect('user.country', 'country');
    queryBuilder.leftJoinAndSelect('user.postalCode', 'postalCode');
    queryBuilder.leftJoinAndSelect(
      'user.userEducationalBackground',
      'userEducationalBackground',
    );
    queryBuilder.leftJoinAndSelect('class', 'class', 'class.coachId = user.id');
    queryBuilder.leftJoinAndSelect(
      'class_topic',
      'classTopic',
      'classTopic.classId = class.id',
    );

    queryBuilder.where('userType.id = :userTypeId', {
      userTypeId: USER_TYPE.COACH,
    });

    queryBuilder.andWhere('user.organizationId = :organizationId', {
      organizationId: organization.id,
    });

    if (pageOptionsDto?.search) {
      queryBuilder.andWhere(
        '(user.firstName ILIKE :search OR user.middleName ILIKE :search OR user.lastName ILIKE :search OR user.fullUserName ILIKE :search OR userEmail.email ILIKE :search)',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    if (pageOptionsDto?.classId) {
      if (Array.isArray(pageOptionsDto.classId)) {
        queryBuilder.andWhere('class.id IN (:...classIds)', {
          classIds: pageOptionsDto.classId,
        });
      } else {
        queryBuilder.andWhere('class.id = :classId', {
          classId: pageOptionsDto.classId,
        });
      }
    }

    queryBuilder
      .skip(pageOptionsDto?.skip || 0)
      .take(pageOptionsDto?.take || 10);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      AdminCoachDto,
      plainToInstance(AdminCoachDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findOne(id: number, organization: OrganizationDto): Promise<User> {
    const user = await this.userRepository.findOne({
      where: {
        id,
        userType: { id: USER_TYPE.COACH },
        organization: { id: organization.id },
      },
      relations: [
        'userEmail',
        'userPhone',
        'userEducationalBackground',
        'userType',
        'city',
        'stateProvince',
        'country',
        'postalCode',
        'organization',
      ],
    });

    if (!user) {
      throw new NotFoundException('Coach not found');
    }

    return user;
  }

  async create(
    organization: OrganizationDto,
    createCoachDto: CreateCoachDto,
  ): Promise<AdminCoachDto> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const cognitoData: AttributeType[] = [];
      const user = new User();

      Object.assign(user, createCoachDto);

      user.country = { id: createCoachDto.countryId } as Country;
      user.stateProvince = {
        id: createCoachDto.stateProvinceId,
      } as StateProvince;
      user.postalCode = { id: createCoachDto.postalCodeId } as PostalCode;
      user.city = { id: createCoachDto.cityId } as City;

      const userEmail = new UserEmail();
      userEmail.email = createCoachDto.email?.toLowerCase();
      user.userEmail = await queryRunner.manager.save(UserEmail, userEmail);

      const userPhone = new UserPhone();
      userPhone.phoneNumber = createCoachDto.phone;
      user.userPhone = await queryRunner.manager.save(UserPhone, userPhone);

      const nickname = generateCognitoUsername(user.firstName, user.lastName);

      cognitoData.push({
        Name: 'custom:org',
        Value: organization.organizationShortName,
      });

      cognitoData.push({
        Name: 'custom:user_type',
        Value: USER_TYPE.COACH.toString(),
      });

      cognitoData.push({
        Name: 'birthdate',
        Value: createCoachDto.dateOfBirth,
      });

      cognitoData.push({
        Name: 'given_name',
        Value: user.firstName,
      });

      cognitoData.push({
        Name: 'family_name',
        Value: user.lastName,
      });

      cognitoData.push({
        Name: 'email',
        Value: user.userEmail.email,
      });

      cognitoData.push({
        Name: 'phone_number',
        Value: user.userPhone.phoneNumber,
      });

      cognitoData.push({
        Name: 'nickname',
        Value: nickname,
      });

      const cognito = await this.cognitoService.signUpByAdmin(
        user.userEmail.email,
        organization.organizationShortName,
        cognitoData,
      );

      user.cognitoId = cognito.User.Attributes.find(
        (attribute) => attribute.Name === 'sub',
      )?.Value;

      user.organization = { id: organization.id } as Organization;
      user.cognitoUsername = cognito.User.Username;
      user.userLinkStatus = { id: USER_LINK_STATUS.ACTIVE } as UserLinkStatus;
      user.userType = { id: USER_TYPE.COACH } as UserType;

      const data = await queryRunner.manager.save(User, user);

      if (createCoachDto.educationalBackground) {
        for await (const background of createCoachDto.educationalBackground) {
          const userBackground = new UserEducationalBackground();

          userBackground.educationalSchool = background.educationalSchool;
          userBackground.graduationYear = background.graduationYear;
          userBackground.user = user;

          await queryRunner.manager.save(
            UserEducationalBackground,
            userBackground,
          );
        }
      }

      await queryRunner.commitTransaction();

      return plainToInstance(AdminCoachDto, data, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async update(
    organization: OrganizationDto,
    coachId: number,
    updateCoachDto: UpdateCoachDto,
  ): Promise<AdminCoachDto> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const user = await this.findOne(coachId, organization);

      Object.assign(user, updateCoachDto);

      if (updateCoachDto.countryId) {
        user.country = { id: updateCoachDto.countryId } as Country;
      }

      if (updateCoachDto.stateProvinceId) {
        user.stateProvince = {
          id: updateCoachDto.stateProvinceId,
        } as StateProvince;
      }

      if (updateCoachDto.postalCodeId) {
        user.postalCode = { id: updateCoachDto.postalCodeId } as PostalCode;
      }

      if (updateCoachDto.cityId) {
        user.city = { id: updateCoachDto.cityId } as City;
      }

      if (updateCoachDto.email) {
        user.userEmail.email = updateCoachDto.email;
        user.userEmail.validated = true;
        user.emailPendingVerification = null;
        await queryRunner.manager.save(UserEmail, user.userEmail);
      }

      if (updateCoachDto.phone) {
        user.userPhone.phoneNumber = updateCoachDto.phone;
        user.userPhone.validated = true;
        user.phonePendingVerification = null;
        await queryRunner.manager.save(UserPhone, user.userPhone);
      }

      const cognitoData: AttributeType[] =
        this.generateUpdateCognitoObject(updateCoachDto);

      await this.cognitoService.adminUpdateUserAttributes(
        user.cognitoUsername,
        cognitoData,
        organization?.organizationShortName,
      );

      const data = await queryRunner.manager.save(User, user);

      if (updateCoachDto.educationalBackground !== undefined) {
        await queryRunner.manager.delete(UserEducationalBackground, {
          user: { id: user.id },
        });

        for await (const background of updateCoachDto.educationalBackground) {
          const userBackground = new UserEducationalBackground();

          userBackground.educationalSchool = background.educationalSchool;
          userBackground.graduationYear = background.graduationYear;
          userBackground.user = user;

          await queryRunner.manager.save(
            UserEducationalBackground,
            userBackground,
          );
        }
      }

      await queryRunner.commitTransaction();

      return plainToInstance(AdminCoachDto, data, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async remove(coachId: number) {
    const coach = await this.userRepository.findOne({
      where: { id: coachId, userType: { id: USER_TYPE.COACH } },
      relations: ['userEmail', 'userPhone', 'bioPicture'],
    });

    if (!coach) {
      throw new NotFoundException('Coach not found');
    }

    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      await queryRunner.manager.softDelete(User, {
        id: coachId,
        userType: { id: USER_TYPE.COACH },
      });

      await queryRunner.manager.delete(UserEducationalBackground, {
        user: { id: coachId },
      });

      await queryRunner.manager.query(
        `UPDATE "${DB_TABLES.CLASS}" SET "coachId" = NULL WHERE "coachId" = $1`,
        [coachId],
      );

      await queryRunner.manager.query(
        `UPDATE "${DB_TABLES.CLASS_TOPIC}" SET "coachId" = NULL WHERE "coachId" = $1`,
        [coachId],
      );

      await queryRunner.manager.query(
        `DELETE FROM "${DB_TABLES.USER_LINK}" WHERE "toId" = $1 AND "userLinkStatusId" = $2 AND "userLinkTypeId" = $3`,
        [coachId, USER_LINK_STATUS.ACTIVE, USER_LINK_TYPE.STUDENT_COACH],
      );

      await queryRunner.manager.softDelete(UserEmail, {
        email: coach.userEmail.email,
      });

      if (coach.userPhone) {
        await queryRunner.manager.softDelete(UserPhone, {
          phoneNumber: coach.userPhone.phoneNumber,
        });
      }

      if (coach.bioPicture) {
        await this.documentService.removeDocument(
          coach.bioPicture.id,
          queryRunner,
        );
      }

      await this.cognitoService.adminDeleteUser(coach.cognitoId);

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async existsInOrganization(organization: OrganizationDto, coachId: number) {
    return await this.userRepository.exists({
      where: {
        id: coachId,
        organization: { id: organization.id },
        active: true,
        userType: { id: USER_TYPE.COACH },
      },
    });
  }

  generateUpdateCognitoObject(
    data: CreateCoachDto | UpdateCoachDto,
  ): AttributeType[] {
    const output: AttributeType[] = [];

    if (data.firstName) {
      output.push({
        Name: 'given_name',
        Value: data.firstName,
      });
    }

    if (data.lastName) {
      output.push({
        Name: 'family_name',
        Value: data.lastName,
      });
    }

    if (data.middleName) {
      output.push({
        Name: 'middle_name',
        Value: data.middleName,
      });
    }

    if (data.dateOfBirth) {
      output.push({
        Name: 'birthdate',
        Value: data.dateOfBirth,
      });
    }

    if (data.email) {
      output.push({
        Name: 'email',
        Value: data.email?.toLowerCase(),
      });

      output.push({
        Name: 'email_verified',
        Value: 'true',
      });
    }

    if (data.phone) {
      output.push({
        Name: 'phone_number',
        Value: data.phone,
      });

      output.push({
        Name: 'phone_number_verified',
        Value: 'true',
      });
    }

    return output;
  }
}
