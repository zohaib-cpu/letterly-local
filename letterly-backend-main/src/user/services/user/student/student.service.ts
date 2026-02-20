import { AttributeType } from '@aws-sdk/client-cognito-identity-provider';
import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { Brackets, Repository } from 'typeorm';
import { ACTIVE_ASSIGNMENT_OVERALL_STATUS_TYPES } from '../../../../assignments/constants/assignment-overall-status-type.constant';
import { AssignmentStatus } from '../../../../assignments/entities/assignment-status.entity';
import { CognitoService } from '../../../../aws/services/cognito.service';
import { ClassService } from '../../../../classes/services/classes.service';
import { PageFetchWithSearchDto } from '../../../../common/dto/page-fetch-with-search.dto';
import { PageMetaDto } from '../../../../common/dto/page-meta.dto';
import { PageOptionsDto } from '../../../../common/dto/page-options.dto';
import { PageDto } from '../../../../common/dto/page.dto';
import { StatusDto } from '../../../../common/dto/status.dto';
import { City } from '../../../../common/entities/city.entity';
import { Country } from '../../../../common/entities/country.entity';
import { PostalCode } from '../../../../common/entities/postal-code.entity';
import { StateProvince } from '../../../../common/entities/state-province.entity';
import { DB_TABLES } from '../../../../config/db-tables';
import { DocumentService } from '../../../../documents/services/document/document.service';
import { generateCognitoUsername } from '../../../../helpers/string';
import { LanguageContext } from '../../../../languages/services/language-context.service';
import { OrganizationDto } from '../../../../organizations/dto/organization/organization.dto';
import { Organization } from '../../../../organizations/entities/organization.entity';
import { USER_LINK_OBJECT_TYPE } from '../../../constants/user-link-object-type.constant';
import { USER_LINK_STATUS } from '../../../constants/user-link-status.constant';
import { USER_LINK_TYPE } from '../../../constants/user-link-type.constant';
import { USER_TYPE } from '../../../constants/user-type.constant';
import { CreateStudentDto } from '../../../dto/student/create-student.dto';
import { StudentFetchDto } from '../../../dto/student/student-fetch.dto';
import { AdminStudentDto } from '../../../dto/student/student.dto';
import { UpdateStudentDto } from '../../../dto/student/update-student.dto';
import { UserDto } from '../../../dto/user.dto';
import { Household } from '../../../entities/household.entity';
import { UserEducationalBackground } from '../../../entities/user-educational-backgrund.entity';
import { UserEmail } from '../../../entities/user-email.entity';
import { UserLinkObjectType } from '../../../entities/user-link-object-type.entity';
import { UserLinkStatus } from '../../../entities/user-link-status.entity';
import { UserLinkType } from '../../../entities/user-link-type.entity';
import { UserLink } from '../../../entities/user-link.entity';
import { UserPhone } from '../../../entities/user-phone.entity';
import { UserType } from '../../../entities/user-type.entity';
import { User } from '../../../entities/user.entity';
import { HouseholdService } from '../../household/household.service';
import { UserService } from '../user.service';

@Injectable()
export class StudentService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService,
    private readonly classService: ClassService,
    @InjectRepository(UserLink)
    private readonly userLinkRepository: Repository<UserLink>,
    @InjectRepository(UserLinkObjectType)
    private readonly userLinkObjectTypeRepository: Repository<UserLinkObjectType>,
    private readonly householdService: HouseholdService,
    private readonly languageContext: LanguageContext,
    private readonly cognitoService: CognitoService,
    private readonly userService: UserService,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
  ) {}

  async findAll(
    organization: OrganizationDto,
    pageOptionsDto: StudentFetchDto,
  ): Promise<PageDto<AdminStudentDto>> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder.leftJoinAndSelect('user.userType', 'userType');

    queryBuilder.leftJoinAndSelect('user.userPhone', 'userPhone');
    queryBuilder.leftJoinAndSelect('user.userEmail', 'userEmail');

    queryBuilder.leftJoinAndSelect('user.city', 'city');
    queryBuilder.leftJoinAndSelect('user.stateProvince', 'stateProvince');
    queryBuilder.leftJoinAndSelect('user.country', 'country');
    queryBuilder.leftJoinAndSelect('user.postalCode', 'postalCode');

    queryBuilder.leftJoinAndSelect('user.notes', 'notes');
    queryBuilder.leftJoinAndSelect('notes.author', 'author');

    queryBuilder.leftJoinAndSelect('user.userLinkStatus', 'userLinkStatus');

    queryBuilder
      .setParameter('coachLinkType', USER_LINK_TYPE.STUDENT_COACH)

      .setParameter('expiryDate', new Date());

    queryBuilder
      .leftJoin(
        'user_link',
        'user_link_coach',
        `user.id = user_link_coach.fromId AND user_link_coach.userLinkTypeId = :coachLinkType AND (user_link_coach.expirationDate IS NULL OR user_link_coach.expirationDate > :expiryDate)`,
      )
      .leftJoinAndSelect('user', 'coach', 'user_link_coach.toId = coach.id');

    queryBuilder.leftJoinAndSelect('user.household', 'household');

    queryBuilder
      .leftJoin(
        'user_link',
        'user_link_class',
        'user.id = user_link_class.fromId',
      )
      .leftJoin('class', 'class', 'user_link_class.toId = class.id')
      .leftJoin('user_link_class.userLinkType', 'user_link_class_type')
      .leftJoin(
        'user_link_class.userLinkObjectType',
        'user_link_class_object_type',
      )
      .leftJoin('user_link_class.userLinkStatus', 'user_link_class_status')
      .leftJoinAndSelect(
        'class',
        'class_details',
        'user_link_class.toId = class_details.id',
      )
      .where('userType.id = :userTypeId', {
        userTypeId: USER_TYPE.STUDENT,
      })
      .andWhere('user.organizationId = :organizationId', {
        organizationId: organization.id,
      });

    if (pageOptionsDto.classIds) {
      queryBuilder.andWhere(
        new Brackets((qb) => {
          qb.where(
            new Brackets((qb2) => {
              qb2
                .where('user_link_class_type.id = :classLinkType', {
                  classLinkType: USER_LINK_TYPE.STUDENT_CLASS,
                })
                .andWhere('user_link_class_status.id = :classLinkStatus', {
                  classLinkStatus: USER_LINK_STATUS.ACTIVE,
                })
                .andWhere(
                  '(user_link_class.expirationDate IS NULL OR user_link_class.expirationDate > :classExpirationDate)',
                  {
                    classExpirationDate: new Date(),
                  },
                );
            }),
          );
        }),
      );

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

    if (pageOptionsDto.coachAssigned !== undefined) {
      if (pageOptionsDto.coachAssigned === true) {
        queryBuilder.andWhere('coach.id IS NOT NULL');
      } else {
        queryBuilder.andWhere('coach.id IS NULL');
      }
    }

    if (pageOptionsDto.coachIds) {
      queryBuilder.andWhere(
        new Brackets((qb) => {
          if (Array.isArray(pageOptionsDto.coachIds)) {
            qb.where('coach.id IN (:...coachIds)', {
              coachIds: pageOptionsDto.coachIds,
            });
          } else {
            qb.where('coach.id = :coachId', {
              coachId: pageOptionsDto.coachIds,
            });
          }

          if (
            Array.isArray(pageOptionsDto.coachIds) &&
            pageOptionsDto.coachIds.some((id) => Number(id) === 0)
          ) {
            qb.orWhere('coach.id IS NULL');
          } else if (
            !Array.isArray(pageOptionsDto.coachIds) &&
            Number(pageOptionsDto.coachIds) === 0
          ) {
            qb.orWhere('coach.id IS NULL');
          }
        }),
      );
    }

    if (pageOptionsDto.classId) {
      queryBuilder.andWhere(
        new Brackets((qb) => {
          qb.where(
            new Brackets((qb2) => {
              qb2
                .where('user_link_class_type.id = :classLinkType', {
                  classLinkType: USER_LINK_TYPE.STUDENT_CLASS,
                })
                .andWhere('user_link_class_status.id = :classLinkStatus', {
                  classLinkStatus: USER_LINK_STATUS.ACTIVE,
                })
                .andWhere(
                  '(user_link_class.expirationDate IS NULL OR user_link_class.expirationDate > :classExpirationDate)',
                  {
                    classExpirationDate: new Date(),
                  },
                );
            }),
          );
        }),
      );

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

    if (pageOptionsDto.programId) {
      queryBuilder
        .leftJoin(
          'class_course',
          'classCourseProgram',
          'classCourseProgram.classId = class.id',
        )
        .leftJoin(
          'course',
          'courseProgram',
          'classCourseProgram.courseId = courseProgram.id',
        );

      if (Array.isArray(pageOptionsDto.programId)) {
        queryBuilder.andWhere('courseProgram.programId IN (:...programIds)', {
          programIds: pageOptionsDto.programId,
        });
      } else {
        queryBuilder.andWhere('courseProgram.programId = :programId', {
          programId: pageOptionsDto.programId,
        });
      }
    }

    // First, check if we need to join AssignmentStatus table
    if (pageOptionsDto.assignmentIds || pageOptionsDto.assignmentStatusIds) {
      // Join the AssignmentStatus table with appropriate conditions
      if (pageOptionsDto.assignmentIds) {
        if (Array.isArray(pageOptionsDto.assignmentIds)) {
          queryBuilder.innerJoin(
            AssignmentStatus,
            'assignmentStatus',
            'assignmentStatus.userId = user.id AND assignmentStatus.assignmentId IN (:...assignmentIds)',
            { assignmentIds: pageOptionsDto.assignmentIds },
          );
        } else {
          queryBuilder.innerJoin(
            AssignmentStatus,
            'assignmentStatus',
            'assignmentStatus.userId = user.id AND assignmentStatus.assignmentId = :assignmentId',
            { assignmentId: pageOptionsDto.assignmentIds },
          );
        }
      } else {
        // If only assignmentStatusIds is provided, join without assignment filter
        queryBuilder.innerJoin(
          AssignmentStatus,
          'assignmentStatus',
          'assignmentStatus.userId = user.id',
        );
      }

      // Apply assignment status filter if provided
      if (pageOptionsDto.assignmentStatusIds) {
        if (Array.isArray(pageOptionsDto.assignmentStatusIds)) {
          queryBuilder.andWhere(
            'assignmentStatus.assignmentOverallStatusTypeId IN (:...assignmentStatusIds)',
            {
              assignmentStatusIds: pageOptionsDto.assignmentStatusIds,
            },
          );
        } else {
          queryBuilder.andWhere(
            'assignmentStatus.assignmentOverallStatusTypeId = :assignmentStatusId',
            {
              assignmentStatusId: pageOptionsDto.assignmentStatusIds,
            },
          );
        }
      } else {
        queryBuilder.andWhere(
          'assignmentStatus.assignmentOverallStatusTypeId IN (:...assignmentStatusIds)',
          {
            assignmentStatusIds: ACTIVE_ASSIGNMENT_OVERALL_STATUS_TYPES,
          },
        );
      }
    }

    if (pageOptionsDto.userLinkStatus) {
      // Apply userLinkStatus filter to the user's own status
      // This filters students based on their own userLinkStatus (not relationship statuses)
      if (Array.isArray(pageOptionsDto.userLinkStatus)) {
        queryBuilder.andWhere('userLinkStatus.id IN (:...userLinkStatus)', {
          userLinkStatus: pageOptionsDto.userLinkStatus,
        });
      } else {
        queryBuilder.andWhere('userLinkStatus.id = :userLinkStatus', {
          userLinkStatus: pageOptionsDto.userLinkStatus,
        });
      }
    }

    if (pageOptionsDto.tutoringClassAssigned) {
      queryBuilder.andWhere(
        'user.tutoringClassAssigned = :tutoringClassAssigned',
        {
          tutoringClassAssigned: pageOptionsDto.tutoringClassAssigned,
        },
      );
    }

    if (pageOptionsDto.householdId) {
      queryBuilder.andWhere('user.householdId = :householdId', {
        householdId: pageOptionsDto.householdId,
      });
    }

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        '(user.firstName ILIKE :search OR user.middleName ILIKE :search OR user.lastName ILIKE :search OR user.fullUserName ILIKE :search OR "userEmail"."email" ILIKE :search OR "userPhone"."phoneNumber" ILIKE :search)',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    const { entities, raw } = await queryBuilder.getRawAndEntities();
    const itemCount = await queryBuilder.getCount();
    const entitiesPrepared = await Promise.all(
      entities.map(async (entity) => {
        const studentRows = raw.filter((data) => data.user_id === entity.id);

        // Get household student count
        const householdStudentCount = entity.household?.id
          ? await queryBuilder
              .clone()
              .where('user.householdId = :householdId', {
                householdId: entity.household.id,
              })
              .andWhere('userType.id = :userTypeId', {
                userTypeId: USER_TYPE.STUDENT,
              })
              .getCount()
          : 0;

        // Get class statistics: activeClassCount = active enrollment in active class
        const classStats = await this.userLinkRepository
          .createQueryBuilder('userLink')
          .select([
            'COUNT(CASE WHEN "userLinkStatus"."id" = :activeStatus AND class.active = true THEN 1 END) as "activeClassCount"',
            'COUNT(*) as "totalEnrolledCount"',
          ])
          .leftJoin('userLink.userLinkStatus', 'userLinkStatus')
          .leftJoin('class', 'class', 'class.id = userLink.toId')
          .where('userLink.fromId = :studentId', { studentId: entity.id })
          .andWhere('userLink.userLinkTypeId = :linkType', {
            linkType: USER_LINK_TYPE.STUDENT_CLASS,
          })
          .setParameter('activeStatus', USER_LINK_STATUS.ACTIVE)
          .getRawOne();

        const coachInfo = studentRows
          .filter((row) => row.coach_id && row.coach_fullUserName)
          .reduce((unique, row) => {
            const exists = unique.some((item) => item.id === row.coach_id);
            if (!exists) {
              unique.push({
                id: row.coach_id,
                firstName: row.coach_firstName,
                middleName: row.coach_middleName,
                lastName: row.coach_lastName,
                suffix: row.coach_suffix,
                fullUserName: row.coach_fullUserName.trim(),
              });
            }
            return unique;
          }, []);

        return {
          ...entity,
          householdStudentCount,
          coaches: coachInfo,
          classStats: {
            activeClassCount: parseInt(classStats.activeClassCount) || 0,
            totalEnrolledCount: parseInt(classStats.totalEnrolledCount) || 0,
          },
          classes: (
            await this.classService.findAll(organization, {
              coachId: entity.id,
              skip: 0,
              take: 1000,
              active: null,
              closed: null,
              archived: null,
              deleted: null,
            })
          ).data,
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      AdminStudentDto,
      plainToInstance(AdminStudentDto, entitiesPrepared, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findAllForFilters(
    organization: OrganizationDto,
  ): Promise<PageDto<AdminStudentDto>> {
    const pageOptionsDto = {
      skip: 0,
      take: 10000,
    } as PageOptionsDto;

    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder.leftJoinAndSelect('user.userType', 'userType');

    queryBuilder.leftJoinAndSelect('user.userPhone', 'userPhone');
    queryBuilder.leftJoinAndSelect('user.userEmail', 'userEmail');

    queryBuilder.leftJoinAndSelect('user.city', 'city');
    queryBuilder.leftJoinAndSelect('user.stateProvince', 'stateProvince');
    queryBuilder.leftJoinAndSelect('user.country', 'country');
    queryBuilder.leftJoinAndSelect('user.postalCode', 'postalCode');

    queryBuilder.leftJoinAndSelect('user.notes', 'notes');
    queryBuilder.leftJoinAndSelect('notes.author', 'author');

    queryBuilder.leftJoinAndSelect('user.userLinkStatus', 'userLinkStatus');

    queryBuilder
      .setParameter('coachLinkType', USER_LINK_TYPE.STUDENT_COACH)

      .setParameter('expiryDate', new Date());

    queryBuilder
      .leftJoin(
        'user_link',
        'user_link_coach',
        `user.id = user_link_coach.fromId AND user_link_coach.userLinkTypeId = :coachLinkType AND (user_link_coach.expirationDate IS NULL OR user_link_coach.expirationDate > :expiryDate)`,
      )
      .leftJoinAndSelect('user', 'coach', 'user_link_coach.toId = coach.id');

    queryBuilder.leftJoinAndSelect('user.household', 'household');

    queryBuilder
      .leftJoin(
        'user_link',
        'user_link_class',
        'user.id = user_link_class.fromId',
      )
      .leftJoin('class', 'class', 'user_link_class.toId = class.id')
      .leftJoin('user_link_class.userLinkType', 'user_link_class_type')
      .leftJoin(
        'user_link_class.userLinkObjectType',
        'user_link_class_object_type',
      )
      .leftJoin('user_link_class.userLinkStatus', 'user_link_class_status')
      .leftJoinAndSelect(
        'class',
        'class_details',
        'user_link_class.toId = class_details.id',
      )
      .where('userType.id = :userTypeId', {
        userTypeId: USER_TYPE.STUDENT,
      })
      .andWhere('user.organizationId = :organizationId', {
        organizationId: organization.id,
      });

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const { entities } = await queryBuilder.getRawAndEntities();
    const itemCount = await queryBuilder.getCount();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      AdminStudentDto,
      plainToInstance(AdminStudentDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findForDynamicFilters(
    organization: OrganizationDto,
    pageOptionsDto?: PageFetchWithSearchDto,
  ): Promise<PageDto<AdminStudentDto>> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder.leftJoinAndSelect('user.userType', 'userType');

    queryBuilder.leftJoinAndSelect('user.userPhone', 'userPhone');
    queryBuilder.leftJoinAndSelect('user.userEmail', 'userEmail');

    queryBuilder.leftJoinAndSelect('user.userLinkStatus', 'userLinkStatus');

    queryBuilder
      .setParameter('coachLinkType', USER_LINK_TYPE.STUDENT_COACH)

      .setParameter('expiryDate', new Date());

    queryBuilder.leftJoin(
      'user_link',
      'user_link_coach',
      `user.id = user_link_coach.fromId AND user_link_coach.userLinkTypeId = :coachLinkType AND (user_link_coach.expirationDate IS NULL OR user_link_coach.expirationDate > :expiryDate)`,
    );

    queryBuilder.leftJoinAndSelect('user.household', 'household');

    queryBuilder
      .where('userType.id = :userTypeId', {
        userTypeId: USER_TYPE.STUDENT,
      })
      .andWhere('user.organizationId = :organizationId', {
        organizationId: organization.id,
      });

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        '(user.firstName ILIKE :search OR user.middleName ILIKE :search OR user.lastName ILIKE :search)',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    queryBuilder.orderBy('user.firstName', pageOptionsDto.order);
    queryBuilder.addOrderBy('user.lastName', pageOptionsDto.order);

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const { entities } = await queryBuilder.getRawAndEntities();
    const itemCount = await queryBuilder.getCount();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      AdminStudentDto,
      plainToInstance(AdminStudentDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findOne(
    id: string | number,
    organization: OrganizationDto,
  ): Promise<UserDto> {
    const user = await this.userService.findOne(
      id,
      organization.organizationShortName,
      false,
    );

    if (!user) {
      throw new NotFoundException('Student not found');
    }

    return user;
  }

  async findSiblings(
    id: string | number,
    organization: OrganizationDto,
  ): Promise<AdminStudentDto[]> {
    const currentStudent = await this.findOne(id, organization);

    const siblings = await this.findAll(organization, {
      householdId: currentStudent.household.id,
      skip: 0,
      take: 20,
    });

    // Filter out the current student
    const siblingsWithoutCurrentStudent = siblings.data.filter(
      (sibling) => sibling.id !== currentStudent.id,
    );

    return siblingsWithoutCurrentStudent;
  }

  async create(
    organization: OrganizationDto,
    createStudentDto: CreateStudentDto,
  ): Promise<AdminStudentDto> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const user = new User();

      Object.assign(user, createStudentDto);

      const household = await this.householdService.findOneOrCreate(
        organization,
        createStudentDto.household,
        this.languageContext.getID(),
      );

      const userEmail = new UserEmail();
      userEmail.email = createStudentDto.email?.toLowerCase();
      user.emailPendingVerification = null;
      userEmail.validated = true;
      user.userEmail = await queryRunner.manager.save(UserEmail, userEmail);

      const userPhone = new UserPhone();
      userPhone.phoneNumber = createStudentDto.phone;
      userPhone.validated = true;
      user.phonePendingVerification = null;
      user.userPhone = await queryRunner.manager.save(UserPhone, userPhone);

      const nickname = generateCognitoUsername(user.firstName, user.lastName);

      const cognitoData: AttributeType[] =
        this.generateUpdateCognitoObject(createStudentDto);

      cognitoData.push({
        Name: 'custom:org',
        Value: organization.organizationShortName,
      });

      cognitoData.push({
        Name: 'custom:user_type',
        Value: USER_TYPE.STUDENT.toString(),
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
      user.household = { id: household.id } as Household;
      user.userType = { id: USER_TYPE.STUDENT } as UserType;

      const data = await queryRunner.manager.save(User, user);

      await queryRunner.commitTransaction();

      return plainToInstance(AdminStudentDto, data, {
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
    id: number,
    updateStudentDto: UpdateStudentDto,
  ): Promise<AdminStudentDto> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const user = await this.findOne(id, organization);

      if (!user) {
        throw new NotFoundException('Student not found');
      }

      Object.assign(user, updateStudentDto);

      if (updateStudentDto.city) {
        user.city = { id: updateStudentDto.city } as City;
      }

      if (updateStudentDto.country) {
        user.country = { id: updateStudentDto.country } as Country;
      }

      if (updateStudentDto.stateProvince) {
        user.stateProvince = {
          id: updateStudentDto.stateProvince,
        } as StateProvince;
      }

      if (updateStudentDto.postalCode) {
        user.postalCode = { id: updateStudentDto.postalCode } as PostalCode;
      }

      if (updateStudentDto.billingAddress1) {
        user.billingAddress1 = updateStudentDto.billingAddress1;
      }

      if (updateStudentDto.billingAddress2) {
        user.billingAddress2 = updateStudentDto.billingAddress2;
      }

      if (updateStudentDto.billingCity) {
        user.billingCity = { id: updateStudentDto.billingCity } as City;
      }

      if (updateStudentDto.billingCountry) {
        user.billingCountry = {
          id: updateStudentDto.billingCountry,
        } as Country;
      }

      if (updateStudentDto.billingStateProvince) {
        user.billingStateProvince = {
          id: updateStudentDto.billingStateProvince,
        } as StateProvince;
      }

      if (updateStudentDto.billingPostalCode) {
        user.billingPostalCode = {
          id: updateStudentDto.billingPostalCode,
        } as PostalCode;
      }

      if (updateStudentDto.sameAsBillingAddress) {
        user.sameAsBillingAddress = updateStudentDto.sameAsBillingAddress;
      }

      const cognitoData: AttributeType[] =
        this.generateUpdateCognitoObject(updateStudentDto);

      await this.cognitoService.adminUpdateUserAttributes(
        user.cognitoUsername,
        cognitoData,
        organization?.organizationShortName,
      );

      if (updateStudentDto.household) {
        user.household = await this.householdService.findOneOrCreate(
          organization,
          updateStudentDto.household,
          this.languageContext.getID(),
        );
      }

      if (updateStudentDto.email) {
        user.userEmail.email = updateStudentDto.email?.toLowerCase();
        user.userEmail.validated = true;
        user.emailPendingVerification = null;
        await queryRunner.manager.save(UserEmail, user.userEmail);
      }

      if (updateStudentDto.phoneNumber) {
        if (!user.userPhone) {
          user.userPhone = new UserPhone();
          user.userPhone.phoneNumber = updateStudentDto.phoneNumber;
          user.userPhone.validated = true;
          user.phonePendingVerification = null;
          await queryRunner.manager.save(UserPhone, user.userPhone);
        } else {
          user.userPhone.phoneNumber = updateStudentDto.phoneNumber;
          user.userPhone.validated = true;
          user.phonePendingVerification = null;
          await queryRunner.manager.save(UserPhone, user.userPhone);
        }
      }

      const data = await queryRunner.manager.save(User, user);

      await queryRunner.commitTransaction();

      return plainToInstance(AdminStudentDto, data, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async assignCoach(studentId: number, coachId: number): Promise<StatusDto> {
    const coach = await this.userRepository.findOne({
      where: { id: coachId },
      relations: ['userType'],
    });

    if (!coach) {
      throw new NotFoundException('Coach not found');
    }

    if (Number(coach.userType.id) !== USER_TYPE.COACH) {
      throw new BadRequestException('User is not a coach');
    }

    const student = await this.userRepository.findOne({
      where: { id: studentId },
      relations: ['userType'],
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    if (Number(student.userType.id) !== USER_TYPE.STUDENT) {
      throw new BadRequestException('User is not a student');
    }

    const userLinkObjectType = await this.userLinkObjectTypeRepository.findOne({
      where: { code: USER_LINK_OBJECT_TYPE.USER },
    });

    const userLink =
      (await this.userLinkRepository.findOne({
        where: {
          from: { id: studentId } as User,
          userLinkObjectType,
          userLinkType: { id: USER_LINK_TYPE.STUDENT_COACH },
          userLinkStatus: { id: USER_LINK_STATUS.ACTIVE },
        },
      })) || new UserLink();

    const linkData = {
      from: { id: studentId } as User,
      toId: coachId,
      userLinkObjectType,
      userLinkType: { id: USER_LINK_TYPE.STUDENT_COACH } as UserLinkType,
      userLinkStatus: { id: USER_LINK_STATUS.ACTIVE } as UserLinkStatus,
    };

    Object.assign(userLink, linkData);

    await this.userLinkRepository.save(userLink);

    return { status: true, details: 'Coach successfully assigned to student' };
  }

  async remove(studentId: number) {
    const student = await this.userRepository.findOne({
      where: { id: studentId, userType: { id: USER_TYPE.STUDENT } },
      relations: ['userEmail', 'userPhone', 'bioPicture'],
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      await queryRunner.manager.softDelete(User, {
        id: studentId,
        userType: { id: USER_TYPE.STUDENT },
      });

      await queryRunner.manager.delete(UserEducationalBackground, {
        user: { id: studentId },
      });

      await queryRunner.manager.query(
        `DELETE FROM "${DB_TABLES.USER_LINK}" WHERE "fromId" = $1 AND "userLinkStatusId" = $2 AND "userLinkTypeId" = $3`,
        [studentId, USER_LINK_STATUS.ACTIVE],
      );

      await queryRunner.manager.query(
        `DELETE FROM "${DB_TABLES.ASSIGNMENT_STATUS}" WHERE "userId" = $1`,
        [studentId],
      );

      await queryRunner.manager.softDelete(UserEmail, {
        email: student.userEmail.email,
      });

      if (student.userPhone) {
        await queryRunner.manager.softDelete(UserPhone, {
          phoneNumber: student.userPhone.phoneNumber,
        });
      }

      if (student.bioPicture) {
        await this.documentService.removeDocument(
          student.bioPicture.id,
          queryRunner,
        );
      }

      await this.cognitoService.adminDeleteUser(student.cognitoId);

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  generateUpdateCognitoObject(
    data: CreateStudentDto | UpdateStudentDto,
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
        Value: data.email,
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
