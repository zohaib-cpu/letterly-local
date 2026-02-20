import {
  BadRequestException,
  ConflictException,
  forwardRef,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Brackets, QueryRunner, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity';
import { ConfigService } from '@nestjs/config';
import { pbkdf2Sync } from 'crypto';
import { UserDto } from '../../dto/user.dto';
import { BasicUserDto } from '../../dto/user-basic.dto';
import { CoachDto } from '../../dto/coach.dto';
import { plainToInstance } from 'class-transformer';
import { CreateIncognitoUserDto } from '../../dto/create-incognito-user.dto';
import { UserEmail } from '../../entities/user-email.entity';
import { OrganizationContext } from '../../../organizations/services/organization-context.service';
import { OrganizationService } from '../../../organizations/services/organization.service';
import { UpdateUserDto } from '../../dto/update-user.dto';
import { UserContext } from './user-context.service';
import { generateRandomString } from '../../../helpers/string';
import { AttributeType } from '@aws-sdk/client-cognito-identity-provider';
import { CognitoService } from '../../../aws/services/cognito.service';
import { ChangePasswordDto } from '../../dto/change-password.dto';
import { ChangeEmailDto } from '../../dto/change-email.dto';
import { ChangePhoneDto } from '../../dto/change-phone.dto';
import { ConfirmChangeEmailDto } from '../../dto/confirm-change-email.dto';
import { ConfirmChangePhoneDto } from '../../dto/confirm-change-phone.dto';
import { StatusDto } from '../../../common/dto/status.dto';
import { UserPhone } from '../../entities/user-phone.entity';
import { DocumentService } from '../../../documents/services/document/document.service';
import { CreateUploadDocumentDto } from '../../../documents/dto/document/create-upload-document.dto';
import { DocumentDto } from '../../../documents/dto/document/document.dto';
import { DOCUMENT_ACCESS_PERMISSION } from '../../../documents/constants/document-access-permission.constant';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { USER_LINK_TYPE } from '../../constants/user-link-type.constant';
import { USER_LINK_OBJECT_TYPE } from '../../constants/user-link-object-type.constant';
import { USER_LINK_STATUS } from '../../constants/user-link-status.constant';
import { ResetPasswordDto } from '../../dto/reset-password.dto';
import { ConfirmResetPasswordDto } from '../../dto/confirm-reset-password.dto';
import { SimpleUserDto } from '../../dto/simple-user.dto';
import { differenceInYears } from 'date-fns';
import { HouseholdService } from '../household/household.service';
import { USER_TYPE } from '../../constants/user-type.constant';
import { UserGuardianService } from './user-guardian.service';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { DocumentTypeService } from '../../../documents/services/document-type/document-type.service';
import { DOCUMENT_LINK_ID_TYPE } from '../../../documents/constants/document-link-id-type.constant';
import { UserLinkService } from '../user-link/user-link.service';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { UserLinkStatus } from '../../entities/user-link-status.entity';
import { PasswordPolicyService } from '../../../password-policies/password-policy.service';
import { ViralLoopsService } from '../../../viral-loops/services/viral-loops.service';
import { FetchEffectiveCoachesDto } from '../../dto/fetch-effective-coaches.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { GetStudentCoachesDto } from '../../dto/get-student-coaches.dto';
import { CacheManagerService } from '../../../cache/cache.service';
@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService,
    private readonly cognitoService: CognitoService,
    private readonly organizationContext: OrganizationContext,
    @Inject(forwardRef(() => OrganizationService))
    private readonly organizationService: OrganizationService,
    private readonly userContext: UserContext,
    @Inject(forwardRef(() => DocumentService))
    private readonly documentService: DocumentService,
    private readonly householdService: HouseholdService,
    private readonly userGuardianService: UserGuardianService,
    private readonly languageContext: LanguageContext,
    private readonly documentTypeService: DocumentTypeService,
    private readonly userLinkService: UserLinkService,
    @InjectRepository(UserEmail)
    private readonly userEmailRepository: Repository<UserEmail>,
    private readonly eventEmitter: EventEmitter2,
    private readonly passwordPolicyService: PasswordPolicyService,
    private readonly viralLoopsService: ViralLoopsService,
    private readonly cacheManager: CacheManagerService,
  ) {}

  async findOne(
    id: string | number,
    organization: string | number = null,
    findByCognitoId: boolean = true,
  ): Promise<UserDto | undefined> {
    // Fix for the missing dependency error
    await new Promise((resolve) => process.nextTick(resolve));

    const queryBuilder = this.userRepository.createQueryBuilder('user');

    const userQuery = queryBuilder
      .innerJoinAndSelect('user.organization', 'organization')
      .innerJoinAndSelect('user.userType', 'userType')
      .leftJoinAndSelect('user.city', 'city')
      .leftJoinAndSelect('user.country', 'country')
      .leftJoinAndSelect('user.stateProvince', 'stateProvince')
      .leftJoinAndSelect('user.postalCode', 'postalCode')
      .leftJoinAndSelect('user.billingCity', 'billingCity')
      .leftJoinAndSelect('user.billingCountry', 'billingCountry')
      .leftJoinAndSelect('user.billingStateProvince', 'billingStateProvince')
      .leftJoinAndSelect('user.billingPostalCode', 'billingPostalCode')
      .leftJoinAndSelect('user.userEmail', 'userEmail')
      .leftJoinAndSelect('user.userPhone', 'userPhone')
      .leftJoinAndSelect('user.groupNumber', 'groupNumber')
      .leftJoinAndSelect('user.bioPicture', 'bioPicture')
      .leftJoinAndSelect('user.household', 'household')
      .leftJoinAndSelect('user.userLinkStatus', 'userLinkStatus')
      .leftJoinAndSelect('user.primaryContactUser', 'primaryContactUser');

    if (organization) {
      userQuery.andWhere(
        new Brackets((qb) => {
          if (typeof organization === 'string') {
            qb.where('organization.organizationShortName = :organization', {
              organization,
            });
          } else if (typeof organization === 'number') {
            qb.where('organization.id = :organization', {
              organization,
            });
          }
        }),
      );
    }

    if (findByCognitoId) {
      userQuery.andWhere('user.cognitoId = :cognitoId', { cognitoId: id });
    } else {
      userQuery.andWhere('user.id = :id', { id });
    }

    const user = await userQuery.getOne();

    let guardians = undefined;
    let fileExtension = undefined;

    if (user && Number(user.userType.id) === USER_TYPE.STUDENT) {
      guardians = await this.userGuardianService.findAll(user.id);

      if (user.parentGuardianEmail && !user.viralLoopsReferrer) {
        const { referralCode } =
          await this.viralLoopsService.getCampaignParticipant(
            user.parentGuardianEmail,
          );

        user.viralLoopsInvited =
          await this.viralLoopsService.isViralLoopsPurchaser(
            user.parentGuardianEmail,
          );
        user.viralLoopsPurchaser = false;
        user.viralLoopsReferralCode = referralCode;
        user.viralLoopsReferrer = user.parentGuardianEmail;

        await this.userRepository.save(user);
      }
    }

    if (
      user &&
      (Number(user.userType.id) === USER_TYPE.PARENT ||
        Number(user.userType.id) === USER_TYPE.GUARDIAN) &&
      (user.viralLoopsPurchaser === null || user.viralLoopsPurchaser === false)
    ) {
      const { referralCode } =
        await this.viralLoopsService.getCampaignParticipant(
          user.userEmail.email,
          user.firstName,
          user.lastName,
        );

      // DOCS: The user record should have a Boolean “Invited” which is set to True/False default:unset if the student was invited.
      // TODO: Need to be discussed
      user.viralLoopsInvited =
        await this.viralLoopsService.isViralLoopsPurchaser(
          user.userEmail.email,
        );
      user.viralLoopsPurchaser = true;
      user.viralLoopsReferralCode = referralCode;
      user.viralLoopsReferrer = user.userEmail.email;

      await this.userRepository.save(user);
    }

    if (user && user.userType.id) {
      fileExtension = await this.documentTypeService.findAllForUserType(
        user.userType.id,
      );
    }

    return user
      ? plainToInstance(UserDto, {
          ...user,
          guardians,
          isSSO: user.isSSO,
          allowedFileExtensions: fileExtension,
        })
      : undefined;
  }

  async findBasicInfo(
    id: string | number,
    organization: string | number,
    findByCognitoId: boolean = true,
  ): Promise<BasicUserDto> {
    // Fix for the missing dependency error
    await new Promise((resolve) => process.nextTick(resolve));

    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder.select([
      'user.id',
      'user.firstName',
      'user.lastName',
      'user.middleName',
      'user.fullUserName',
      'user.suffix',
      'user.emailPendingVerification',
      'user.phonePendingVerification',
      'userEmail.email',
      'userPhone.phoneNumber',
    ]);

    queryBuilder
      .innerJoin('user.organization', 'organization')
      .leftJoin('user.userEmail', 'userEmail')
      .leftJoin('user.userPhone', 'userPhone');

    if (organization) {
      queryBuilder.andWhere(
        new Brackets((qb) => {
          if (typeof organization === 'string') {
            qb.where('organization.organizationShortName = :organization', {
              organization,
            });
          } else if (typeof organization === 'number') {
            qb.where('organization.id = :organization', {
              organization,
            });
          }
        }),
      );
    }

    if (findByCognitoId) {
      queryBuilder.andWhere('user.cognitoId = :cognitoId', { cognitoId: id });
    } else {
      queryBuilder.andWhere('user.id = :id', { id });
    }

    const user = await queryBuilder.getOne();

    return user ? plainToInstance(BasicUserDto, user) : undefined;
  }

  async findCoach(
    id: string | number,
    organization: string | number,
    findByCognitoId: boolean = true,
  ): Promise<CoachDto | Record<string, never> | undefined> {
    const user = await this.findOne(id, organization, findByCognitoId);

    const queryBuilder = this.userRepository.createQueryBuilder('coach');

    queryBuilder
      .innerJoinAndSelect('coach.organization', 'organization')
      .innerJoinAndSelect('coach.userType', 'userType')
      .innerJoinAndSelect('coach.userEmail', 'userEmail')
      .leftJoinAndSelect('coach.userPhone', 'userPhone')
      .leftJoinAndSelect('coach.bioPicture', 'bioPicture')
      .leftJoinAndSelect(
        'bioPicture.documentAccessPermission',
        'documentAccessPermission',
      )
      .leftJoinAndSelect('bioPicture.organization', 'bioPictureOrganization');

    // Get from the user link table
    queryBuilder
      .innerJoin(
        'user_link',
        'user_link_coach',
        `coach.id = user_link_coach.toId`,
      )
      .andWhere('user_link_coach.fromId = :user', { user: user.id });

    queryBuilder
      .innerJoin('user_link_coach.userLinkType', 'user_link_coach_type')
      .andWhere('user_link_coach_type.id = :coachStudent', {
        coachStudent: USER_LINK_TYPE.STUDENT_COACH,
      });

    queryBuilder
      .innerJoin(
        'user_link_coach.userLinkObjectType',
        'user_link_coach_object_type',
      )
      .andWhere('user_link_coach_object_type.code = :coachLinkObjectType', {
        coachLinkObjectType: USER_LINK_OBJECT_TYPE.USER,
      });

    queryBuilder
      .innerJoin('user_link_coach.userLinkStatus', 'user_link_coach_status')
      .andWhere('user_link_coach_status.id = :coachLinkStatus', {
        coachLinkStatus: USER_LINK_STATUS.ACTIVE,
      });

    queryBuilder.andWhere(
      '(user_link_coach.expirationDate IS NULL OR user_link_coach.expirationDate > :coachExpirationDate)',
      {
        coachExpirationDate: new Date(),
      },
    );

    const coach = await queryBuilder.getOne();

    if (!coach) {
      return {};
    }

    let profilePicture = undefined;

    if (coach && coach.bioPicture) {
      const picture = await this.documentService.transformDocumentToDto(
        coach.bioPicture,
      );

      profilePicture = picture.documentUrl;
    }

    return coach
      ? plainToInstance(
          CoachDto,
          { ...coach, profilePicture },
          {
            excludeExtraneousValues: true,
          },
        )
      : undefined;
  }

  async findCoaches(
    id: string | number,
    organization: string | number,
    pageOptionsDto: FetchEffectiveCoachesDto = new FetchEffectiveCoachesDto(),
    findByCognitoId: boolean = true,
  ): Promise<PageDto<GetStudentCoachesDto>> {
    const user = await this.findOne(id, organization, findByCognitoId);

    const queryBuilder = this.userRepository.createQueryBuilder('coach');

    queryBuilder
      .select('coach.id', 'coach_id')
      .addSelect('coach.firstName', 'coach_firstName')
      .addSelect('coach.lastName', 'coach_lastName')
      .addSelect('coach.middleName', 'coach_middleName')
      .addSelect('coach.bioDescription', 'coach_bioDescription')
      .addSelect('coachUserEmail.email', 'coach_email')
      .addSelect('MAX(directLink.id)', 'userLink_id')
      .addSelect('studentClassCoach.id', 'student_class_coach_id')
      .addSelect('studentClassCoach.coachId', 'student_class_coach_coachId')
      .addSelect('class.id', 'class_id')
      .addSelect('class.coachId', 'class_coachId')
      .addSelect('class.className', 'class_name')
      .addSelect('classTopic.id', 'classTopic_id')
      .addSelect('classTopic.coachId', 'classTopic_coachId')
      .addSelect('classTopic.title', 'classTopic_title');

    if (pageOptionsDto.userAssignedCoachFirst) {
      queryBuilder.addSelect(
        'CASE WHEN directLink.id IS NOT NULL THEN 1 ' +
          'WHEN studentClassCoach.id IS NOT NULL THEN 2 ' +
          'WHEN class.coachId = coach.id THEN 3 ' +
          'WHEN classTopic.coachId = coach.id THEN 4 ' +
          'ELSE 5 END',
        'coach_sort_priority',
      );
    }

    queryBuilder
      .innerJoin('coach.organization', 'organization')
      .innerJoin('coach.userType', 'coachUserType')
      .leftJoin('coach.userEmail', 'coachUserEmail')
      .leftJoin('coach.userPhone', 'coachUserPhone')
      .leftJoinAndSelect('coach.bioPicture', 'bioPicture')
      .leftJoinAndSelect(
        'bioPicture.documentAccessPermission',
        'documentAccessPermission',
      )
      .leftJoinAndSelect('bioPicture.organization', 'bioPictureOrganization')

      // 2. Classes where the coach is the class coach
      .leftJoin(
        'user_link',
        'studentClassLink',
        'studentClassLink.fromId = :userId AND studentClassLink.userLinkTypeId = :studentClassLinkType AND studentClassLink.userLinkStatusId = :activeLinkStatus AND (studentClassLink.expirationDate IS NULL OR studentClassLink.expirationDate >= :now)',
        {
          userId: user.id,
          studentClassLinkType: USER_LINK_TYPE.STUDENT_CLASS,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
          now: new Date(),
        },
      )
      .leftJoin('class', 'class', 'class.id = studentClassLink.toId')

      // Join user_class_coach for student-specific class coach assignments
      // 1. Student-class coach relationships (highest priority)
      .leftJoin(
        'user_class_coach',
        'studentClassCoach',
        'studentClassCoach.userId = :userId AND studentClassCoach.classId = class.id AND studentClassCoach.deletedAt IS NULL',
        { userId: user.id },
      )

      // 3. Class topics where the coach is the topic coach
      .leftJoin('class_topic', 'classTopic', 'classTopic.classId = class.id')

      // 4. Direct coach-student user link relationship
      .leftJoin(
        'user_link',
        'directLink',
        'directLink.fromId = :userId AND directLink.toId = coach.id AND directLink.userLinkTypeId = :studentCoachLinkType AND directLink.userLinkStatusId = :activeLinkStatus AND (directLink.expirationDate IS NULL OR directLink.expirationDate >= :now)',
        {
          userId: user.id,
          studentCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          activeLinkStatus: USER_LINK_STATUS.ACTIVE,
          now: new Date(),
        },
      )
      .leftJoin(
        'user_link_object_type',
        'directLinkObjectType',
        'directLink.userLinkObjectTypeId = directLinkObjectType.id AND directLinkObjectType.code = :userLinkObjectTypeCode',
        {
          userLinkObjectTypeCode: USER_LINK_OBJECT_TYPE.USER,
        },
      )

      // Main WHERE clause - coach is connected to this student through any of the above methods
      .where(
        new Brackets((qb) => {
          // 1. Student-Class Coach (highest priority)
          qb.where('studentClassCoach.coachId = coach.id');

          // 2. Class Coach (if no student-class coach)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId = coach.id',
          );

          // 3. Class Topic Coach (if no student-class coach or class coach)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId = coach.id',
          );

          // 4. Direct coach relationship (lowest priority)
          qb.orWhere(
            'studentClassCoach.id IS NULL AND class.coachId IS NULL AND classTopic.coachId IS NULL ' +
              'AND directLink.id IS NOT NULL AND directLinkObjectType.code = :userLinkObjectTypeCode',
            { userLinkObjectTypeCode: USER_LINK_OBJECT_TYPE.USER },
          );
        }),
      )

      // Coach must be a coach
      .andWhere('coachUserType.code = :coachUserType', {
        coachUserType: 'COACH',
      })

      // Group by for aggregates
      .groupBy('coach.id')
      .addGroupBy('coach.firstName')
      .addGroupBy('coach.lastName')
      .addGroupBy('coachUserEmail.id')
      .addGroupBy('coach.middleName')
      .addGroupBy('coachUserEmail.email')
      .addGroupBy('studentClassCoach.id')
      .addGroupBy('studentClassCoach.coachId')
      .addGroupBy('class.id')
      .addGroupBy('class.coachId')
      .addGroupBy('class.className')
      .addGroupBy('classTopic.id')
      .addGroupBy('classTopic.coachId')
      .addGroupBy('classTopic.title')
      .addGroupBy('directLink.id')
      .addGroupBy('directLinkObjectType.code')
      .addGroupBy('bioPicture.id')
      .addGroupBy('documentAccessPermission.id')
      .addGroupBy('bioPictureOrganization.id');

    if (pageOptionsDto.userAssignedCoachFirst) {
      queryBuilder.orderBy('coach_sort_priority', 'ASC');
    }

    // Apply pagination
    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    queryBuilder.distinct(true);

    // Get both count and results
    const itemCount = await queryBuilder.getCount();
    const { entities, raw } = await queryBuilder.getRawAndEntities();

    // Process entities to build coach DTOs
    const outputPromises = entities.map(async (entity) => {
      // Find all rows for this coach
      const coachRows = raw.filter((row) => row.coach_id === entity.id);

      // Initialize relationships array
      const relationships = [];

      // Track which lessons are already assigned to relationships
      const assignedLessonIds = new Set();

      // 1. Student-Class Coach relationships (highest priority)
      const studentClassCoachClasses = [];
      const studentClassCoachLessons = [];

      // Find classes with student-class-coach assignments
      const studentClassCoachClassIds = new Set();
      coachRows.forEach((row) => {
        if (row.student_class_coach_coachId && row.class_id) {
          studentClassCoachClassIds.add(row.class_id);
          if (
            row.class_name &&
            !studentClassCoachClasses.includes(row.class_name)
          ) {
            studentClassCoachClasses.push(row.class_name);
          }
        }
      });

      // Find lessons in these classes
      coachRows.forEach((row) => {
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
          type: 'Student Class Coach',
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
      coachRows.forEach((row) => {
        if (row.class_coachId && row.class_id) {
          classCoachClassIds.add(row.class_id);
          if (row.class_name && !classCoachClasses.includes(row.class_name)) {
            classCoachClasses.push(row.class_name);
          }
        }
      });

      // Find lessons in these classes
      coachRows.forEach((row) => {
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
      const lessonCoachClasses = new Set();

      // Find lessons where the coach is the lesson coach
      coachRows.forEach((row) => {
        if (
          row.classTopic_coachId &&
          row.classTopic_id &&
          !assignedLessonIds.has(row.classTopic_id)
        ) {
          lessonCoachLessons.push(row.classTopic_title);
          assignedLessonIds.add(row.classTopic_id);

          // Add the parent class name if it exists
          if (row.class_name) {
            lessonCoachClasses.add(row.class_name);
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
      const directCoachClasses = [];
      const directCoachLessons = [];

      // Check if there's a direct coach assignment
      const isDirectCoach = coachRows.some((row) => row.userLink_id);

      if (isDirectCoach) {
        // Find classes that the student is enrolled in
        coachRows.forEach((row) => {
          if (
            row.class_id &&
            row.class_name &&
            !studentClassCoachClassIds.has(row.class_id) &&
            !classCoachClassIds.has(row.class_id) &&
            !directCoachClasses.includes(row.class_name)
          ) {
            directCoachClasses.push(row.class_name);
          }

          // Find remaining lessons
          if (
            row.classTopic_id &&
            row.classTopic_title &&
            !assignedLessonIds.has(row.classTopic_id)
          ) {
            directCoachLessons.push(row.classTopic_title);
            assignedLessonIds.add(row.classTopic_id);
          }
        });

        // Always add direct coach relationship if it exists
        relationships.push({
          type: 'User Assigned Coach',
          colorKey: 'user-assigned',
          classes: directCoachClasses,
          lessons: directCoachLessons,
        });
      }

      // Get profile picture
      let profilePicture = undefined;
      if (entity.bioPicture) {
        const picture = await this.documentService.transformDocumentToDto(
          entity.bioPicture,
        );
        profilePicture = picture.documentUrl;
      }

      // Primary coach type is the highest priority relationship type
      const primaryCoachType =
        relationships.length > 0 ? relationships[0].type : 'Unknown';

      return {
        id: entity.id,
        firstName: entity.firstName,
        middleName: entity.middleName,
        lastName: entity.lastName,
        suffix: entity.suffix,
        fullUserName: entity.fullUserName,
        email: entity.userEmail?.email,
        bioDescription: entity.bioDescription,
        profilePicture,
        coachType: primaryCoachType,
        relationships,
      };
    });

    // Resolve all promises
    const output = await Promise.all(outputPromises);

    // Create page metadata
    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    // Return paginated results
    return new PageDto(GetStudentCoachesDto, output, pageMetaDto);
  }

  async createIncognitoUser(
    organization: string | number,
    createUserDto: CreateIncognitoUserDto,
  ): Promise<UserDto> {
    const org = await this.organizationService.findOne(organization);
    const lockKey = `create_user_${createUserDto.cognitoId}_${org.id}`;

    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Acquire a lock
      await queryRunner.query('SELECT pg_advisory_xact_lock(hashtext($1))', [
        lockKey,
      ]);

      // Check if user already exists
      const existingUser = await this.findOne(
        createUserDto.cognitoId,
        org.organizationShortName,
      );

      if (existingUser) {
        await queryRunner.commitTransaction();

        return existingUser;
      }

      // Create user email
      const userEmail = queryRunner.manager.create(UserEmail, {
        email: createUserDto.userEmail?.toLowerCase(),
        validated: true,
      });
      const savedUserEmail = await queryRunner.manager.save(
        UserEmail,
        userEmail,
      );

      // Create user phone if provided
      let savedUserPhone = undefined;
      if (createUserDto.userPhone) {
        const userPhone = queryRunner.manager.create(UserPhone, {
          phoneNumber: createUserDto.userPhone,
          validated: true,
        });
        savedUserPhone = await queryRunner.manager.save(UserPhone, userPhone);
      }

      const household = await this.householdService.create(org, {
        householdName: createUserDto.lastName,
        languageId: this.languageContext.getID(),
      });

      // Create user
      const user = queryRunner.manager.create(User, {
        ...createUserDto,
        globalToken: this.generateRandomAccessCode(),
        firstName: createUserDto.firstName || 'First Name',
        lastName: createUserDto.lastName || 'Last Name',
        organization: { id: org.id },
        userEmail: savedUserEmail,
        emailPendingVerification: null,
        phonePendingVerification: null,
        userType: { id: createUserDto.userTypeId },
        ...(household && { household }),
        ...(createUserDto.userPhone && { userPhone: savedUserPhone }),
        ...(createUserDto.googleUserId && {
          googleUserId: createUserDto.googleUserId,
        }),
      });

      const savedUser = await queryRunner.manager.save(User, user);

      await this.resetAccessCode(savedUser.id, null, queryRunner);

      await queryRunner.commitTransaction();

      return plainToInstance(UserDto, savedUser);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      if (error.code === '23505') {
        // PostgreSQL unique constraint violation error code
        throw new ConflictException('User already exists');
      }
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async update(
    organization: OrganizationDto | null,
    accessToken: string,
    updateUserDto: UpdateUserDto,
  ): Promise<UserDto> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const user = await this.findOne(
        this.userContext.getSub(),
        this.organizationContext.getCode(),
      );

      if (!user) {
        throw new NotFoundException(
          `User with ID "${this.userContext.getID()}" not found`,
        );
      }

      await this.cognitoService.updateUserAttributes(
        accessToken,
        this.generateUpdateCognitoObject(updateUserDto),
        organization === null
          ? user?.organization?.organizationShortName
          : this.organizationContext.getCode(),
      );

      if (updateUserDto.dateOfBirth) {
        user.age = differenceInYears(
          new Date(),
          new Date(updateUserDto.dateOfBirth),
        );
      }

      Object.assign(user, updateUserDto);

      if (Number(this.userContext.getUserTypeId()) === USER_TYPE.PARENT) {
        const children = await this.userLinkService.findMyChildren(
          organization,
          user.id,
          {
            page: 1,
            take: 1000,
            skip: 0,
          },
        );

        if (children.data.length > 0) {
          for (const child of children.data) {
            await this.updateChildAddress(organization, child.id, {
              address1: user.address1,
              address2: user.address2,
              cityId: user.city?.id,
              countryId: user.country?.id,
              stateProvinceId: user.stateProvince?.id,
              postalCodeId: user.postalCode?.id,
            });
          }
        }
      }

      if (
        updateUserDto.address1 ||
        updateUserDto.address2 ||
        updateUserDto.city ||
        updateUserDto.country ||
        updateUserDto.stateProvince ||
        updateUserDto.postalCode
      ) {
        user.copyAddressFromParent = false;
      }

      await this.userRepository.save(user);

      await queryRunner.commitTransaction();

      return user
        ? plainToInstance(
            UserDto,
            await this.findOne(
              this.userContext.getSub(),
              this.organizationContext.getCode(),
            ),
          )
        : undefined;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findOneOrCreate(
    id: string,
    organization: string | number,
    createUserDto: CreateIncognitoUserDto,
  ): Promise<UserDto | undefined> {
    let user = await this.findOne(id, organization);

    if (!user) {
      user = await this.createIncognitoUser(organization, createUserDto);
    }

    return user;
  }

  async findOneByGlobalCode(
    globalToken: string,
    organizationId: number,
  ): Promise<UserDto> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    return await queryBuilder
      .where('user.globalToken = :globalToken', {
        globalToken: globalToken,
      })
      .andWhere('user.organizationId = :organization', {
        organization: organizationId,
      })
      .innerJoinAndSelect('user.userEmail', 'userEmail')
      .getOne();
  }

  generateUpdateCognitoObject(updateUserDto: UpdateUserDto): AttributeType[] {
    const output: AttributeType[] = [];

    if (updateUserDto.firstName) {
      output.push({
        Name: 'given_name',
        Value: updateUserDto.firstName,
      });
    }

    if (updateUserDto.lastName) {
      output.push({
        Name: 'family_name',
        Value: updateUserDto.lastName,
      });
    }

    if (updateUserDto.middleName) {
      output.push({
        Name: 'middle_name',
        Value: updateUserDto.middleName,
      });
    }

    if (updateUserDto.dateOfBirth) {
      output.push({
        Name: 'birthdate',
        Value: updateUserDto.dateOfBirth,
      });
    }

    return output;
  }

  async resetPassword(
    resetPasswordDto: ResetPasswordDto,
    organization: OrganizationDto,
  ) {
    const uid = generateRandomString(10);

    this.eventEmitter.emit('auth.event', {
      event: 'reset-password-by-user',
      organization: organization.organizationShortName,
      user: 'anonymous',
      data: {
        uid,
        step: 1,
        username: resetPasswordDto.username,
        status: 'pending',
      },
    });

    const cognitoUser = await this.cognitoService.getUserInfoByAdmin(
      resetPasswordDto.username,
    );

    if (cognitoUser === false) {
      this.eventEmitter.emit('auth.event', {
        event: 'reset-password-by-user',
        organization: organization.organizationShortName,
        user: 'anonymous',
        data: {
          uid,
          step: 2,
          username: resetPasswordDto.username,
          status: 'failed',
          message: 'User not found',
        },
      });

      return {
        status: true,
        details: {
          medium: 'EMAIL',
          shortMessage: 'Password reset link has been sent to your email',
          message:
            "If an account with that email exists, you will receive a password reset link shortly. Please check your inbox and follow the instructions. If you don't see the email, check your spam folder.",
        },
      } as StatusDto;
    }

    const isEmailVerified = this.cognitoService.findAttributeValue(
      cognitoUser.UserAttributes,
      'email_verified',
    );

    const isPhoneVerified = this.cognitoService.findAttributeValue(
      cognitoUser.UserAttributes,
      'phone_number_verified',
    );

    this.eventEmitter.emit('auth.event', {
      event: 'reset-password-by-user',
      organization: organization.organizationShortName,
      user: cognitoUser.Username,
      data: {
        uid,
        step: 3,
        username: resetPasswordDto.username,
        status: 'pending',
        message:
          'Email status: ' +
          isEmailVerified +
          ' Phone status: ' +
          isPhoneVerified,
      },
    });

    try {
      // Email is not verified and phone is not verified or do not exist
      if (
        isEmailVerified.toLocaleLowerCase() === 'false' &&
        (!isPhoneVerified || isPhoneVerified.toLocaleLowerCase() === 'false')
      ) {
        this.eventEmitter.emit('auth.event', {
          event: 'reset-password-by-user',
          organization: organization.organizationShortName,
          user: cognitoUser.Username,
          data: {
            uid,
            step: 4,
            username: resetPasswordDto.username,
            status: 'pending',
            message:
              'Email and phone are not verified, setting to verified and sending reset link',
          },
        });

        await this.cognitoService.adminUpdateUserAttributes(
          resetPasswordDto.username,
          [
            {
              Name: 'email_verified',
              Value: 'true',
            },
          ],
        );

        // Sleep for 500 milliseconds
        await new Promise((resolve) => setTimeout(resolve, 500));

        this.eventEmitter.emit('auth.event', {
          event: 'reset-password-by-user',
          organization: organization.organizationShortName,
          user: cognitoUser.Username,
          data: {
            uid,
            step: 5,
            username: resetPasswordDto.username,
            status: 'pending',
            message: 'Sending reset link',
          },
        });

        await this.cognitoService.resetPassword(
          resetPasswordDto.username,
          organization.organizationShortName,
        );

        // Sleep for 500 milliseconds
        await new Promise((resolve) => setTimeout(resolve, 500));

        await this.cognitoService.adminUpdateUserAttributes(
          resetPasswordDto.username,
          [
            {
              Name: 'email_verified',
              Value: 'false',
            },
          ],
        );

        return {
          status: true,
          details: {
            medium: 'EMAIL',
            shortMessage: 'Password reset link has been sent to your email',
            message:
              "If an account with that email exists, you will receive a password reset link shortly. Please check your inbox and follow the instructions. If you don't see the email, check your spam folder.",
          },
        } as StatusDto;
      }

      this.eventEmitter.emit('auth.event', {
        event: 'reset-password-by-user',
        organization: organization.organizationShortName,
        user: cognitoUser.Username,
        data: {
          uid,
          step: 6,
          username: resetPasswordDto.username,
          status: 'pending',
          message: 'Sending reset link',
        },
      });

      await this.cognitoService.resetPassword(
        resetPasswordDto.username,
        organization.organizationShortName,
      );

      return {
        status: true,
        details: {
          medium: 'EMAIL',
          shortMessage: 'Password reset link has been sent to your email',
          message:
            "If an account with that email exists, you will receive a password reset link shortly. Please check your inbox and follow the instructions. If you don't see the email, check your spam folder.",
        },
      } as StatusDto;
    } catch (error) {
      if (
        isEmailVerified.toLocaleLowerCase() === 'false' &&
        (!isPhoneVerified || isPhoneVerified.toLocaleLowerCase() === 'false')
      ) {
        await this.cognitoService.adminUpdateUserAttributes(
          resetPasswordDto.username,
          [{ Name: 'email_verified', Value: 'false' }],
        );
      }

      return {
        status: false,
        details: {
          medium: 'EMAIL',
          destination: cognitoUser.UserAttributes.find(
            (attr) => attr.Name === 'email',
          )?.Value,
          shortMessage: 'Password reset link has not been sent',
          message:
            'There was an error sending the password reset link. Please try again later.',
        },
      } as StatusDto;
    }
  }

  async confirmResetPassword(
    confirmResetPasswordDto: ConfirmResetPasswordDto,
  ): Promise<StatusDto> {
    const uid = generateRandomString(10);

    try {
      const user = await this.cognitoService.getUserInfoByAdmin(
        confirmResetPasswordDto.username,
      );

      if (!user) {
        this.eventEmitter.emit('auth.event', {
          event: 'confirm-reset-password-by-user',
          organization: 'anonymous',
          user: 'anonymous',
          data: {
            uid,
            step: 1,
            username: confirmResetPasswordDto.username,
            status: 'failed',
            message: 'User not found',
          },
        });

        return {
          status: false,
          details: 'user not found in the database',
        } as StatusDto;
      }

      const userTypeId = user.UserAttributes.find(
        (attr) => attr.Name === 'custom:user_type',
      )?.Value;

      if (!userTypeId) {
        return {
          status: false,
          details: 'user type ID not found',
        } as StatusDto;
      }

      if (
        !this.passwordPolicyService.validatePassword(
          confirmResetPasswordDto.password,
          Number(userTypeId),
        )
      ) {
        throw new BadRequestException(
          'Password does not meet the policy requirements',
        );
      }

      this.eventEmitter.emit('auth.event', {
        event: 'confirm-reset-password-by-user',
        organization: 'anonymous',
        user: 'anonymous',
        data: {
          uid,
          step: 2,
          username: confirmResetPasswordDto.username,
          status: 'pending',
          message: 'Confirming reset password',
        },
      });

      await this.cognitoService.confirmResetPassword(
        confirmResetPasswordDto.username,
        confirmResetPasswordDto.password,
        confirmResetPasswordDto.code,
      );

      await this.userRepository.update(
        { cognitoId: user.Username },
        {
          isPasswordExpired: false,
        },
      );

      this.eventEmitter.emit('auth.event', {
        event: 'confirm-reset-password-by-user',
        organization: 'anonymous',
        user: 'anonymous',
        data: {
          uid,
          step: 3,
          username: confirmResetPasswordDto.username,
          status: 'success',
          message: 'Password reset successfully',
        },
      });

      return {
        status: true,
      } as StatusDto;
    } catch (error) {
      this.eventEmitter.emit('auth.event', {
        event: 'confirm-reset-password-by-user',
        organization: 'anonymous',
        user: 'anonymous',
        data: {
          uid,
          step: 4,
          username: confirmResetPasswordDto.username,
          status: 'failed',
          message: 'Password reset failed: ' + error.message,
        },
      });

      return { status: false } as StatusDto;
    }
  }

  async changePassword(
    accessToken: string,
    changePasswordDto: ChangePasswordDto,
  ): Promise<UserDto> {
    const user = await this.findOne(
      this.userContext.getSub(),
      this.organizationContext.getCode(),
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (
      !this.passwordPolicyService.validatePassword(
        changePasswordDto.newPassword,
        user.userType.id,
      )
    ) {
      throw new BadRequestException(
        'password does not meet the policy requirements',
      );
    }

    const uid = generateRandomString(10);

    this.eventEmitter.emit('auth.event', {
      event: 'change-password',
      organization: user.organization.organizationShortName,
      user: user.id,
      data: {
        uid,
        step: 1,
        status: 'pending',
        message: 'Changing password init',
      },
    });

    await this.cognitoService.changePassword(
      accessToken,
      changePasswordDto.oldPassword,
      changePasswordDto.newPassword,
    );

    // Update the user password expired attribute
    await this.cognitoService.adminUpdateUserAttributes(user.cognitoId, [
      { Name: 'custom:isPasswordExpired', Value: 'false' },
    ]);

    // Save in the database the new password
    await this.userRepository.update(user.id, {
      isPasswordExpired: false,
    });

    this.eventEmitter.emit('auth.event', {
      event: 'change-password',
      organization: user.organization.organizationShortName,
      user: user.id,
      data: {
        uid,
        step: 2,
        status: 'success',
        message: 'Password changed successfully',
      },
    });

    return user ? plainToInstance(UserDto, user) : undefined;
  }

  async changeEmail(
    accessToken: string,
    redirectUrl: string,
    changeEmailDto: ChangeEmailDto,
  ): Promise<StatusDto> {
    const user = await this.findOne(
      this.userContext.getSub(),
      this.organizationContext.getCode(),
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const lowercaseEmail = changeEmailDto.newEmail?.toLowerCase();

    await this.cognitoService.updateUserAttributes(
      accessToken,
      [
        {
          Name: 'email',
          Value: lowercaseEmail,
        },
        {
          Name: 'custom:pending_email',
          Value: lowercaseEmail,
        },
        {
          Name: 'custom:redirect',
          Value:
            this.organizationContext.getCode() ||
            user?.organization?.organizationShortName,
        },
      ],
      this.organizationContext.getCode() ||
        user?.organization?.organizationShortName,
    );

    user.userEmail.email = lowercaseEmail;
    user.userEmail.validated = false;
    user.emailPendingVerification = true;

    await this.userRepository.save(user);

    return { status: true } as StatusDto;
  }

  async confirmChangeEmail(
    accessToken: string,
    confirmChangeEmailDto: ConfirmChangeEmailDto,
  ): Promise<StatusDto> {
    const user = await this.findOne(
      this.userContext.getSub(),
      this.organizationContext.getCode(),
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.cognitoService.verifyUserAttribute(
      accessToken,
      'email',
      confirmChangeEmailDto.confirmationCode,
    );

    await this.cognitoService.updateUserAttributes(
      accessToken,
      [
        {
          Name: 'custom:redirect',
          Value: '',
        },
        {
          Name: 'custom:pending_email',
          Value: '',
        },
      ],
      this.organizationContext.getCode() ||
        user?.organization?.organizationShortName,
    );

    const cognitoUser = await this.cognitoService.getUserInfo(
      accessToken,
      false,
    );

    user.userEmail.email = this.cognitoService.findAttributeValue(
      cognitoUser.UserAttributes,
      'email',
    );

    user.emailPendingVerification = false;
    user.userEmail.validated = true;
    user.active = true;

    await this.userRepository.save(user);

    return { status: true } as StatusDto;
  }

  async changePhone(
    accessToken: string,
    redirectUrl: string,
    changePhoneDto: ChangePhoneDto,
  ): Promise<StatusDto> {
    const user = await this.findOne(
      this.userContext.getSub(),
      this.organizationContext.getCode(),
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.cognitoService.updateUserAttributes(
      accessToken,
      [
        {
          Name: 'phone_number',
          Value: changePhoneDto.newPhoneNumber,
        },
        {
          Name: 'custom:pending_phone',
          Value: changePhoneDto.newPhoneNumber,
        },
        {
          Name: 'custom:redirect',
          Value:
            this.organizationContext.getCode() ||
            user?.organization?.organizationShortName,
        },
      ],
      this.organizationContext.getCode() ||
        user?.organization?.organizationShortName,
    );

    if (!user.userPhone) {
      user.userPhone = new UserPhone();

      user.userPhone.phoneNumber = changePhoneDto.newPhoneNumber;
      user.userPhone.validated = false;
    } else {
      user.userPhone.phoneNumber = changePhoneDto.newPhoneNumber;
      user.userPhone.validated = false;
    }

    user.phonePendingVerification = true;

    await this.userRepository.save(user);

    return { status: true } as StatusDto;
  }

  async confirmChangePhone(
    accessToken: string,
    confirmChangePhoneDto: ConfirmChangePhoneDto,
  ): Promise<StatusDto> {
    const user = await this.findOne(
      this.userContext.getSub(),
      this.organizationContext.getCode(),
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.cognitoService.verifyUserAttribute(
      accessToken,
      'phone_number',
      confirmChangePhoneDto.confirmationCode,
    );

    await this.cognitoService.updateUserAttributes(
      accessToken,
      [
        {
          Name: 'custom:redirect',
          Value: '',
        },
        {
          Name: 'custom:pending_phone',
          Value: '',
        },
      ],
      this.organizationContext.getCode() ||
        user?.organization?.organizationShortName,
    );

    if (!user.userPhone) {
      user.userPhone = new UserPhone();
    }

    const cognitoUser = await this.cognitoService.getUserInfo(
      accessToken,
      false,
    );

    user.userPhone.phoneNumber = this.cognitoService.findAttributeValue(
      cognitoUser.UserAttributes,
      'phone_number',
    );

    user.phonePendingVerification = false;
    user.userPhone.validated = true;
    user.active = true;

    await this.userRepository.save(user);

    return { status: true } as StatusDto;
  }

  async setAvatar(organization: OrganizationDto, file: Express.Multer.File) {
    const user = await this.findOne(
      this.userContext.getSub(),
      this.organizationContext.getCode(),
    );

    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      if (
        user.bioPicture &&
        (await this.documentService.canBeRemoved(
          user.id,
          DOCUMENT_LINK_ID_TYPE.OWNER,
          user.bioPicture.id,
        ))
      ) {
        await this.documentService.removeDocument(
          user.bioPicture.id,
          queryRunner,
        );
      }

      const document = await this.documentService.uploadInternalFile(
        organization,
        file,
        {
          published: true,
          title: `User ${user.id} avatar`,
        } as CreateUploadDocumentDto,
        DOCUMENT_ACCESS_PERMISSION.PUBLIC,
        null,
        null,
        null,
        queryRunner,
      );

      user.bioPicture = { id: document.id } as DocumentDto;

      await queryRunner.manager.save(User, user);

      await queryRunner.commitTransaction();

      return { status: true } as StatusDto;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async resetAccessCode(
    userId: number,
    customToken?: string,
    queryRunner?: QueryRunner,
  ): Promise<StatusDto> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.userRepository.manager.connection.createQueryRunner('master');
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    const uid = generateRandomString(10);

    const user = await queryRunner.manager.findOne(User, {
      where: { id: userId },
      relations: ['organization'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    try {
      this.eventEmitter.emit('auth.event', {
        event: 'login-by-code',
        organization: user.organization.organizationShortName,
        user: user.id,
        data: {
          uid,
          step: 1,
          status: 'pending',
          message: 'Trying to reset access code',
        },
      });

      const token = customToken || this.generateRandomAccessCode();

      await this.cognitoService.adminUpdateUserAttributes(
        user.cognitoId,
        [
          {
            Name: 'custom:globalToken',
            Value: token,
          },
        ],
        user?.organization?.organizationShortName,
      );

      // Token cannot be hashed because it is a random string and must be stored as plain text (must be available for admin users)
      user.globalToken = token;

      await queryRunner.manager.save(user);

      this.eventEmitter.emit('auth.event', {
        event: 'login-by-code',
        organization: user.organization.organizationShortName,
        user: user.id,
        data: {
          uid,
          step: 2,
          status: 'success',
          message: 'Access code reset successfully',
        },
      });

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return { status: true, details: { token } } as StatusDto;
    } catch (error) {
      this.eventEmitter.emit('auth.event', {
        event: 'login-by-code',
        organization: user.organization.organizationShortName,
        user: user.id,
        data: {
          uid,
          step: 3,
          status: 'failed',
          message: `Access code reset error: ${error.message}`,
        },
      });

      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw error;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async removeAccessCode(
    userId: number,
    queryRunner?: QueryRunner,
  ): Promise<StatusDto> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.userRepository.manager.connection.createQueryRunner('master');
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      const user = await queryRunner.manager.findOne(User, {
        where: { id: userId },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      await this.cognitoService.adminUpdateUserAttributes(
        user.cognitoId,
        [
          {
            Name: 'custom:globalToken',
            Value: '',
          },
        ],
        user?.organization?.organizationShortName,
      );

      user.globalToken = null;

      await queryRunner.manager.save(user);

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return { status: true } as StatusDto;
    } catch (error) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw error;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async resendPhoneConfirmationCode(accessToken: string): Promise<StatusDto> {
    const user = await this.cognitoService.getUserInfo(accessToken, false);

    const phoneNumber = this.cognitoService.findAttributeValue(
      user.UserAttributes,
      'custom:pending_phone',
    );

    if (!phoneNumber) {
      return { status: false } as StatusDto;
    }

    await this.changePhone(
      accessToken,
      this.cognitoService.findAttributeValue(
        user.UserAttributes,
        'custom:redirect',
      ),
      { newPhoneNumber: phoneNumber },
    );

    return { status: true } as StatusDto;
  }

  async resendEmailConfirmationCode(accessToken: string): Promise<StatusDto> {
    const user = await this.cognitoService.getUserInfo(accessToken, false);

    const email = this.cognitoService.findAttributeValue(
      user.UserAttributes,
      'custom:pending_email',
    );

    if (!email) {
      return { status: false } as StatusDto;
    }

    await this.changeEmail(
      accessToken,
      this.cognitoService.findAttributeValue(
        user.UserAttributes,
        'custom:redirect',
      ),
      { newEmail: email },
    );

    return { status: true } as StatusDto;
  }

  async resendStaticPhoneConfirmationCode(
    organization: OrganizationDto,
    username: string,
  ): Promise<StatusDto> {
    const user = await this.cognitoService.getUserInfoByAdmin(username);

    if (!user) {
      throw new BadRequestException(
        'Phone confirmation could not be sent. User not found',
      );
    }

    const phoneNumber = this.cognitoService.findAttributeValue(
      user.UserAttributes,
      'phone_number',
    );

    this.eventEmitter.emit('reset.user-phone', {
      cognitoId: user.Username,
      phone_number: phoneNumber,
      organizationSlug: organization.organizationShortName,
    });

    return { status: true } as StatusDto;
  }

  async resendStaticEmailConfirmationCode(
    organization: OrganizationDto,
    username: string,
    isLostPassword: boolean = false,
  ): Promise<StatusDto> {
    const user = await this.cognitoService.getUserInfoByAdmin(username);

    if (!user) {
      throw new BadRequestException(
        'Email confirmation could not be sent. User not found',
      );
    }

    const email = this.cognitoService.findAttributeValue(
      user.UserAttributes,
      'email',
    );

    this.eventEmitter.emit('reset.user-email', {
      cognitoId: user.Username,
      email,
      organizationSlug: organization.organizationShortName,
      isLostPassword,
    });

    return { status: true } as StatusDto;
  }

  generateRandomAccessCode(): string {
    const code = generateRandomString(15, {
      withNumbers: true,
      withSymbols: false,
    });

    return code;
  }

  hash(password: string): string {
    return pbkdf2Sync(
      password,
      this.configService.get<string>('DB_PASSWORD_SALT'),
      10000,
      100,
      'sha512',
    ).toString('hex');
  }

  // Get users assigned to the specific class
  async getUsersForCourse(courseId: number): Promise<SimpleUserDto[]> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder
      .innerJoin('user_course', 'userCourse', 'user.id = userCourse.userId')
      .innerJoin('course', 'course', 'course.id = userCourse.courseId')
      .where('userCourse.courseId = :courseId', { courseId });

    queryBuilder.leftJoinAndSelect('userCourse.userPayment', 'userPayment');
    queryBuilder.andWhere(
      '(userPayment.paymentDate IS NOT NULL AND userPayment.paymentPending = false)',
    );

    return plainToInstance(SimpleUserDto, await queryBuilder.getMany(), {
      excludeExtraneousValues: true,
    });
  }

  // Get users assigned to the specific class
  async getUsersForClass(classId: number): Promise<SimpleUserDto[]> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder
      .innerJoin(
        'user_link',
        'user_link_class',
        `user.id = user_link_class.fromId`,
      )
      .innerJoin(
        'user_link_object_type',
        'user_link_class_object_type',
        `user_link_class.userLinkObjectTypeId = user_link_class_object_type.id`,
      )
      .innerJoin(
        'user_link_status',
        'user_link_class_status',
        `user_link_class.userLinkStatusId = user_link_class_status.id`,
      )
      .where('user_link_class.toId = :classId', { classId })
      .andWhere('user_link_class.userLinkTypeId = :classLinkType', {
        classLinkType: USER_LINK_TYPE.STUDENT_CLASS,
      })
      .andWhere(
        '(user_link_class.expirationDate IS NULL OR user_link_class.expirationDate > :expiryDate)',
        {
          expiryDate: new Date(),
        },
      )
      .andWhere('user_link_class_status.id = :linkStatus', {
        linkStatus: USER_LINK_STATUS.ACTIVE,
      })
      .andWhere('user_link_class_object_type.code = :classLinkObjectType', {
        classLinkObjectType: USER_LINK_OBJECT_TYPE.CLASSES,
      });

    return plainToInstance(SimpleUserDto, await queryBuilder.getMany(), {
      excludeExtraneousValues: true,
    });
  }

  // Get users assigned to the specific class topic
  async getUsersForClassTopic(classTopicId: number): Promise<SimpleUserDto[]> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder
      .innerJoin(
        'user_link',
        'user_link_lesson',
        `user.id = user_link_lesson.fromId`,
      )
      .innerJoin(
        'user_link_object_type',
        'user_link_lesson_object_type',
        `user_link_lesson.userLinkObjectTypeId = user_link_lesson_object_type.id`,
      )
      .innerJoin(
        'user_link_status',
        'user_link_lesson_status',
        `user_link_lesson.userLinkStatusId = user_link_lesson_status.id`,
      )
      .where('user_link_lesson.toId = :classTopicId', { classTopicId })
      .andWhere('user_link_lesson.userLinkTypeId = :classLinkType', {
        classLinkType: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
      })
      .andWhere(
        '(user_link_lesson.expirationDate IS NULL OR user_link_lesson.expirationDate > :expiryDate)',
        {
          expiryDate: new Date(),
        },
      )
      .andWhere('user_link_lesson_status.id = :linkStatus', {
        linkStatus: USER_LINK_STATUS.ACTIVE,
      })
      .andWhere('user_link_lesson_object_type.code = :classLinkObjectType', {
        classLinkObjectType: USER_LINK_OBJECT_TYPE.CLASSTOPIC,
      })
      .limit(10000);

    return plainToInstance(SimpleUserDto, await queryBuilder.getMany(), {
      excludeExtraneousValues: true,
    });
  }

  async getCoach(
    organization: OrganizationDto,
    userId: number,
  ): Promise<UserDto> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder
      .leftJoin(
        'user_link',
        'user_link_coach',
        `user.id = user_link_coach.fromId AND user.userLinkTypeId = :coachLinkType AND user.userLinkStatusId = :linkStatus AND (user.expirationDate IS NULL OR user.expirationDate > :expiryDate)`,
      )
      .setParameter('coachLinkType', USER_LINK_TYPE.STUDENT_COACH)
      .setParameter('linkStatus', USER_LINK_STATUS.ACTIVE)
      .setParameter('expiryDate', new Date())
      .where('user.id = :userId', { userId })
      .andWhere('user.organizationId = :organizationId', {
        organizationId: organization.id,
      });

    return plainToInstance(UserDto, await queryBuilder.getOne(), {
      excludeExtraneousValues: true,
    });
  }

  async getStudentsCount(organization?: OrganizationDto): Promise<number> {
    if (organization) {
      return await this.userRepository.count({
        where: {
          organization: { id: organization.id },
          userType: { id: USER_TYPE.STUDENT },
        },
      });
    }

    return await this.userRepository.count({
      where: { userType: { id: USER_TYPE.STUDENT } },
    });
  }

  async getCoachesCount(organization?: OrganizationDto): Promise<number> {
    if (organization) {
      return await this.userRepository.count({
        where: {
          organization: { id: organization.id },
          userType: { id: USER_TYPE.COACH },
        },
      });
    }

    return await this.userRepository.count({
      where: { userType: { id: USER_TYPE.COACH } },
    });
  }

  async userExists(
    userId: number,
    organizationId?: number,
    userType?: USER_TYPE,
  ): Promise<boolean> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();

    try {
      return await queryRunner.manager.exists(User, {
        where: {
          id: userId,
          ...(organizationId && { organization: { id: organizationId } }),
          ...(userType && { userType: { id: userType } }),
        },
      });
    } catch (error) {
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async updateFirstLogin(userId: number): Promise<StatusDto> {
    try {
      await this.userRepository.update(userId, {
        isFirstLogin: false,
      });
    } catch (error) {
      throw error;
    }

    return { status: true } as StatusDto;
  }

  async updateChildAddress(
    organization: OrganizationDto,
    userId: number,
    address: {
      address1: string;
      address2: string;
      cityId: number;
      countryId: number;
      stateProvinceId: number;
      postalCodeId: number;
    },
  ): Promise<StatusDto> {
    const data = await this.userRepository.update(
      {
        id: userId,
        ...(organization && { organization: { id: organization.id } }),
        copyAddressFromParent: true,
      },
      {
        address1: address.address1,
        address2: address.address2,
        city: { id: address.cityId },
        country: { id: address.countryId },
        stateProvince: { id: address.stateProvinceId },
        postalCode: { id: address.postalCodeId },
      },
    );

    if (data.affected === 0) {
      return { status: false } as StatusDto;
    }

    return { status: true } as StatusDto;
  }

  async confirmEmail(userId: number): Promise<StatusDto> {
    const user = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['userEmail', 'userPhone', 'organization'],
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.userEmailRepository.update(user.userEmail.id, {
      validated: true,
    });

    user.emailPendingVerification = false;
    user.active = true;
    user.userLinkStatus = { id: USER_LINK_STATUS.ACTIVE } as UserLinkStatus;

    await this.userRepository.save(user);

    await this.cognitoService.adminVerifyUserAttribute(
      user.cognitoId,
      'email_verified',
      undefined,
      user.organization.organizationShortName,
    );

    return { status: true } as StatusDto;
  }

  @OnEvent('reset.user-email')
  async handleResetUserEmail(payload: {
    cognitoId: string;
    email: string;
    organizationSlug: string;
    isLostPassword: boolean;
  }) {
    this.logger.log(
      'User email reset: ' + payload.email + ' - ' + payload.cognitoId,
    );
    await this.cognitoService.adminUpdateUserAttributes(
      payload.cognitoId,
      [
        {
          Name: 'email',
          Value: 'temporary-' + payload.email?.toLowerCase(),
        },
        {
          Name: 'email_verified',
          Value: 'true',
        },
        {
          Name: 'custom:pending_email',
          Value: payload.email?.toLowerCase(),
        },
      ],
      payload?.organizationSlug,
      payload?.isLostPassword,
    );

    await new Promise((resolve) => setTimeout(resolve, 5000));

    await this.cognitoService.adminUpdateUserAttributes(
      payload.cognitoId,
      [
        {
          Name: 'email',
          Value: payload.email?.toLowerCase(),
        },
        {
          Name: 'email_verified',
          Value: 'false',
        },
        {
          Name: 'custom:pending_email',
          Value: payload.email?.toLowerCase(),
        },
        {
          Name: 'custom:redirect',
          Value: 'onboarding',
        },
      ],
      payload?.organizationSlug,
      payload?.isLostPassword,
    );

    await new Promise((resolve) => setTimeout(resolve, 3000));

    await this.cognitoService.adminUpdateUserAttributes(
      payload.cognitoId,
      [
        {
          Name: 'email',
          Value: payload.email?.toLowerCase(),
        },
        {
          Name: 'email_verified',
          Value: 'true',
        },
        {
          Name: 'custom:pending_email',
          Value: '',
        },
        {
          Name: 'custom:redirect',
          Value: 'onboarding',
        },
      ],
      payload?.organizationSlug,
      payload?.isLostPassword,
    );

    await new Promise((resolve) => setTimeout(resolve, 1000));

    await this.cognitoService.adminVerifyUserAttribute(
      payload.cognitoId,
      'email_verified',
      'false',
      payload?.organizationSlug,
      payload?.isLostPassword,
    );
  }

  @OnEvent('reset.user-phone')
  async handleResetUserPhone(payload: {
    cognitoId: string;
    phone_number: string;
    organizationSlug: string;
  }) {
    this.logger.log(
      'User phone reset: ' + payload.phone_number + ' - ' + payload.cognitoId,
    );
    await this.cognitoService.adminUpdateUserAttributes(
      payload.cognitoId,
      [
        {
          Name: 'phone_number',
          Value: payload.phone_number + '00000',
        },
        {
          Name: 'phone_number_verified',
          Value: 'true',
        },
        {
          Name: 'custom:pending_phone',
          Value: payload.phone_number,
        },
      ],
      payload?.organizationSlug,
    );

    await new Promise((resolve) => setTimeout(resolve, 5000));

    await this.cognitoService.adminUpdateUserAttributes(
      payload.cognitoId,
      [
        {
          Name: 'phone_number',
          Value: payload.phone_number,
        },
        {
          Name: 'phone_number_verified',
          Value: 'false',
        },
        {
          Name: 'custom:pending_phone',
          Value: payload.phone_number,
        },
        {
          Name: 'custom:redirect',
          Value: 'onboarding',
        },
      ],
      payload?.organizationSlug,
    );

    await new Promise((resolve) => setTimeout(resolve, 3000));

    await this.cognitoService.adminUpdateUserAttributes(
      payload.cognitoId,
      [
        {
          Name: 'phone_number',
          Value: payload.phone_number,
        },
        {
          Name: 'phone_number_verified',
          Value: 'true',
        },
        {
          Name: 'custom:pending_phone',
          Value: '',
        },
        {
          Name: 'custom:redirect',
          Value: 'onboarding',
        },
      ],
      payload?.organizationSlug,
    );

    await new Promise((resolve) => setTimeout(resolve, 1000));

    await this.cognitoService.adminVerifyUserAttribute(
      payload.cognitoId,
      'phone_number_verified',
      'false',
      payload?.organizationSlug,
    );
  }

  async confirmUserEmail(
    username: string,
    confirmationCode: string,
  ): Promise<StatusDto> {
    try {
      const user = await this.cognitoService.getUserInfoByAdmin(username);

      if (!user) {
        throw new NotFoundException('User not found');
      }

      await this.cognitoService.confirmSignUp(username, confirmationCode);

      const localUser = await this.userRepository.findOne({
        where: { cognitoId: user.Username },
        relations: ['userEmail', 'userLinkStatus'],
      });

      if (!localUser) {
        throw new NotFoundException('Local user not found');
      }

      localUser.active = true;
      localUser.emailPendingVerification = false;
      localUser.userEmail.validated = true;
      localUser.userLinkStatus = {
        id: USER_LINK_STATUS.ACTIVE,
      } as UserLinkStatus;

      await this.userRepository.save(localUser);

      return { status: true } as StatusDto;
    } catch (error) {
      this.logger.error('Error confirming user email:', error);
      return { status: false, details: error.message } as StatusDto;
    }
  }

  async linkGoogleAccount(
    userId: string,
    googleToken: string,
    accessToken: string,
  ) {
    const cacheKey = `user_info_${accessToken}`;

    try {
      const googleUserData = await this.verifyGoogleToken(googleToken);

      await this.checkIfGoogleAccountExists(googleUserData.email);

      await this.cognitoService.adminLinkProviderForUser(
        userId,
        googleUserData.sub,
      );

      await this.userRepository.update(
        { cognitoId: userId },
        { googleUserId: googleUserData.sub },
      );

      await this.cacheManager.del(cacheKey, true);
      await this.cognitoService.getUserInfo(accessToken, true);

      return { success: true, message: 'Google account linked successfully' };
    } catch (error) {
      console.log('error', error);
      throw new Error(`Failed to link Google account: ${error.message}`);
    }
  }

  async unlinkGoogleAccount(
    userId: string,
    googleUserId: string,
    accessToken: string,
  ) {
    const cacheKey = `user_info_${accessToken}`;

    try {
      await this.cognitoService.adminDisableProviderForUser(googleUserId);

      await this.userRepository.update(
        { cognitoId: userId },
        { googleUserId: null },
      );

      await this.cacheManager.del(cacheKey, true);
      await this.cognitoService.getUserInfo(accessToken, true);

      return { success: true, message: 'Google account unlinked successfully' };
    } catch (error) {
      throw new Error(`Failed to unlink Google account: ${error.message}`);
    }
  }

  async forceLinkAccount(
    provider: string,
    userId: string,
    googleUserId: string,
  ): Promise<StatusDto> {
    const user = await this.userRepository.findOne({
      where: { cognitoId: userId },
    });

    if (!['google', 'facebook', 'apple'].includes(provider)) {
      throw new BadRequestException('Invalid provider');
    }

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user?.googleUserId) {
      throw new BadRequestException('Google account already linked');
    }

    await this.checkIfGoogleAccountExists(user.userEmail.email);

    await this.userRepository.update(
      { cognitoId: userId },
      { googleUserId: googleUserId },
    );

    return { status: true, details: 'Google account linked successfully' };
  }

  private async verifyGoogleToken(token: string) {
    const response = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${token}`,
    );
    const data = await response.json();

    if (data.error) {
      throw new Error('Invalid Google token');
    }

    return data;
  }

  private async checkIfGoogleAccountExists(email: string) {
    try {
      const params = {
        Filter: `email = "${email}"`,
        Limit: 1,
      };

      const result = await this.cognitoService.listUsers(params);

      if (result.Users && result.Users.length > 0) {
        const user = result.Users[0];
        const hasGoogleProvider = user.Attributes?.some(
          (attr) =>
            attr.Name === 'identities' && attr.Value?.includes('Google'),
        );

        if (hasGoogleProvider) {
          throw new Error('Google account is already linked to another user');
        }
      }
    } catch (error) {
      throw error;
    }
  }
}
