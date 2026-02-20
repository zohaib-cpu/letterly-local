import { AttributeType } from '@aws-sdk/client-cognito-identity-provider';
import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { In, QueryRunner, Repository } from 'typeorm';
import { AssignmentStatus } from '../../../assignments/entities/assignment-status.entity';
import { FeedbackGrade } from '../../../assignments/entities/feedback-grade.entity';
import { FeedbackKnowledgePoint } from '../../../assignments/entities/feedback-knowledge-point.entity';
import { Submission } from '../../../assignments/entities/submission.entity';
import { CognitoService } from '../../../aws/services/cognito.service';
import { StudentClassStatus } from '../../../classes/entities/student-class-status.entity';
import { StudentLessonStatus } from '../../../classes/entities/student-lesson-status.entity';
import { PageMetaDto } from '../../../common/dto/page-meta.dto';
import { PageDto } from '../../../common/dto/page.dto';
import { StatusDto } from '../../../common/dto/status.dto';
import { Email } from '../../../emails/entities/email.entity';
import { EVENT_RECORD_TYPE } from '../../../events/constants/event-record-type-ids.constant';
import { Event } from '../../../events/entities/event.entity';
import {
  generateCognitoUsername,
  generateRandomString,
} from '../../../helpers/string';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { Organization } from '../../../organizations/entities/organization.entity';
import { OrganizationService } from '../../../organizations/services/organization.service';
import { PasswordPolicyService } from '../../../password-policies/password-policy.service';
import { Matrix } from '../../../statistics/entities/matrix.entity';
import { StatisticRubric } from '../../../statistics/entities/statistic-rubric.entity';
import { StatisticTrendItem } from '../../../statistics/entities/statistic-trend-item.entity';
import { StatisticTrend } from '../../../statistics/entities/statistic-trend.entity';
import { Statistic } from '../../../statistics/entities/statistic.entity';
import { UserContext } from '../../../user/services/user/user-context.service';
import { ViralLoopsService } from '../../../viral-loops/services/viral-loops.service';
import { USER_LINK_OBJECT_TYPE } from '../../constants/user-link-object-type.constant';
import { USER_LINK_STATUS } from '../../constants/user-link-status.constant';
import { USER_LINK_TYPE } from '../../constants/user-link-type.constant';
import { USER_ROLE_TYPE } from '../../constants/user-role-type.constant';
import { USER_TYPE } from '../../constants/user-type.constant';
import { AdminCreateUserRelationshipDto } from '../../dto/admin-create-user-relationship.dto';
import { AdminCreateUserDto } from '../../dto/admin-create-user.dto';
import { AdminFetchUserDto } from '../../dto/admin-fetch-user.dto';
import { AdminUpdateUserDto } from '../../dto/admin-update-user.dto';
import { AdminUserDto } from '../../dto/admin-user.dto';
import { UserCourse } from '../../entities/user-course.entity';
import { UserEmail } from '../../entities/user-email.entity';
import { UserLinkStatus } from '../../entities/user-link-status.entity';
import { UserLink } from '../../entities/user-link.entity';
import { UserPayment } from '../../entities/user-payment.entity';
import { UserPhone } from '../../entities/user-phone.entity';
import { UserRoleType } from '../../entities/user-role-type.entity';
import { UserRole } from '../../entities/user-role.entity';
import { UserType } from '../../entities/user-type.entity';
import { User } from '../../entities/user.entity';
import { HouseholdService } from '../household/household.service';
import { UserAttributeService } from '../user-attribute/user-attribute.service';
import { UserLinkService } from '../user-link/user-link.service';
import { UserNoteService } from '../user-note/user-note.service';
import { UserService } from './user.service';
@Injectable()
export class AdminUserService {
  private readonly logger = new Logger(AdminUserService.name);

  constructor(
    private readonly userService: UserService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly userContext: UserContext,
    private readonly userAttributeService: UserAttributeService,
    private readonly userNoteService: UserNoteService,
    private readonly householdService: HouseholdService,
    private readonly organizationService: OrganizationService,
    private readonly cognitoService: CognitoService,
    private readonly userLinkService: UserLinkService,
    private readonly viralLoopsService: ViralLoopsService,
    private readonly passwordPolicyService: PasswordPolicyService,
    @InjectRepository(UserEmail)
    private readonly userEmailRepository: Repository<UserEmail>,
    @InjectRepository(UserPhone)
    private readonly userPhoneRepository: Repository<UserPhone>,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async findAll(
    pageOptionsDto: AdminFetchUserDto,
    organization?: OrganizationDto,
  ): Promise<PageDto<AdminUserDto>> {
    const queryBuilder = this.userRepository.createQueryBuilder('user');

    queryBuilder.innerJoinAndSelect('user.organization', 'organization');
    queryBuilder.innerJoinAndSelect('user.userType', 'userType');
    queryBuilder.innerJoinAndSelect('user.userEmail', 'email');
    queryBuilder.leftJoinAndSelect('user.userPhone', 'phone');

    // Map user roles even though there's no direct relation in the User entity
    queryBuilder.leftJoinAndMapMany(
      'user.userRoles',
      UserRole,
      'userRoles',
      'userRoles.user = user.id AND userRoles.deletedAt IS NULL',
    );

    // Map user role types through user roles
    queryBuilder.leftJoinAndMapMany(
      'user.userRoleTypes',
      UserRoleType,
      'userRoleTypes',
      'userRoles.userRoleType = userRoleTypes.id',
    );

    if (pageOptionsDto.organizationId) {
      queryBuilder.andWhere('organization.id = :organizationId', {
        organizationId: pageOptionsDto.organizationId,
      });
    } else if (organization) {
      queryBuilder.andWhere('organization.id = :organizationId', {
        organizationId: organization.id,
      });
    }

    if (typeof pageOptionsDto.userTypeId === 'number') {
      queryBuilder.andWhere('userType.id = :userTypeId', {
        userTypeId: pageOptionsDto.userTypeId,
      });
    }

    if (pageOptionsDto.userRoleTypeId) {
      queryBuilder.andWhere('userRoleTypes.id = :userRoleTypeId', {
        userRoleTypeId: pageOptionsDto.userRoleTypeId,
      });
    }

    if (pageOptionsDto.userRoleTypeId === 0) {
      queryBuilder.andWhere('userRoleTypes.id IS NULL');
    }

    if (
      pageOptionsDto.phoneVerified !== null &&
      pageOptionsDto.phoneVerified !== undefined
    ) {
      queryBuilder.andWhere('phone.validated = :phoneVerified', {
        phoneVerified: pageOptionsDto.phoneVerified,
      });
    }

    if (
      pageOptionsDto.emailVerified !== null &&
      pageOptionsDto.emailVerified !== undefined
    ) {
      queryBuilder.andWhere('email.validated = :emailVerified', {
        emailVerified: pageOptionsDto.emailVerified,
      });
    }

    if (pageOptionsDto.active === true) {
      queryBuilder.andWhere('user.active = true');
    } else if (pageOptionsDto.active === false) {
      queryBuilder.andWhere('user.active = false');
    }

    if (pageOptionsDto.search) {
      queryBuilder.andWhere(
        '(user.firstName ILIKE :search OR user.lastName ILIKE :search OR email.email ILIKE :search OR phone.phoneNumber ILIKE :search)',
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    if (pageOptionsDto.firstName) {
      queryBuilder.andWhere('user.firstName ILIKE :firstName', {
        firstName: `%${pageOptionsDto.firstName}%`,
      });
    }

    if (pageOptionsDto.lastName) {
      queryBuilder.andWhere('user.lastName ILIKE :lastName', {
        lastName: `%${pageOptionsDto.lastName}%`,
      });
    }

    if (pageOptionsDto.email) {
      queryBuilder.andWhere('email.email ILIKE :email', {
        email: `%${pageOptionsDto.email}%`,
      });
    }

    if (pageOptionsDto.phone) {
      queryBuilder.andWhere('phone.phoneNumber ILIKE :phone', {
        phone: `%${pageOptionsDto.phone}%`,
      });
    }

    queryBuilder.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(
      AdminUserDto,
      plainToInstance(AdminUserDto, entities, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async findOne(
    userId: number,
    organization: OrganizationDto | null = null,
  ): Promise<AdminUserDto> {
    const user = await this.userService.findOne(
      userId,
      Number(organization?.id) ?? null,
      false,
    );

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const userAttributes = await this.userAttributeService.findAll(
      organization,
      {
        userId: user.id,
        skip: 0,
        take: 1000,
      },
    );

    const userNotes = await this.userNoteService.findAll(user.id, {
      skip: 0,
      take: 1000,
    });

    user.userAttributes = userAttributes.data;
    user.userNotes = userNotes.data;

    return plainToInstance(AdminUserDto, user);
  }

  async create(createUserDto: AdminCreateUserDto): Promise<AdminUserDto> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    const organization = await this.organizationService.findOneBySlug(
      createUserDto.organizationSlug,
    );

    let cognitoId: string | null = null;

    try {
      const user = new User();

      user.firstName = createUserDto.firstName;
      user.middleName = createUserDto.middleName;
      user.lastName = createUserDto.lastName;
      user.organization = { id: organization.id } as Organization;
      user.userType = { id: createUserDto.userTypeId } as UserType;
      user.dateOfBirth = createUserDto.dateOfBirth
        ? new Date(createUserDto.dateOfBirth)
        : new Date('2000-01-01');

      const userEmail = new UserEmail();
      userEmail.email = createUserDto.email;
      userEmail.validated = true;
      user.emailPendingVerification = null;
      user.userEmail = await queryRunner.manager.save(UserEmail, userEmail);

      if (createUserDto.phone) {
        const userPhone = new UserPhone();
        userPhone.phoneNumber = createUserDto.phone;
        userPhone.validated = true;
        user.phonePendingVerification = null;
        user.userPhone = await queryRunner.manager.save(UserPhone, userPhone);
      }

      const nickname = generateCognitoUsername(user.firstName, user.lastName);

      const cognitoData: AttributeType[] =
        this.generateUpdateCognitoObject(createUserDto);

      cognitoData.push({
        Name: 'custom:org',
        Value: organization.organizationShortName,
      });

      cognitoData.push({
        Name: 'custom:user_type',
        Value: createUserDto.userTypeId.toString(),
      });

      cognitoData.push({
        Name: 'nickname',
        Value: nickname,
      });

      const cognito = await this.cognitoService.signUpByAdmin(
        user.userEmail.email?.toLowerCase(),
        organization.organizationShortName,
        cognitoData,
      );

      cognitoId = user.cognitoId = cognito.User.Attributes.find(
        (attribute) => attribute.Name === 'sub',
      )?.Value;

      user.cognitoUsername = cognito.User.Username;
      user.userLinkStatus = { id: USER_LINK_STATUS.ACTIVE } as UserLinkStatus;

      if (Number(createUserDto.userTypeId) === USER_TYPE.PARENT) {
        const { referralCode } =
          await this.viralLoopsService.getCampaignParticipant(
            createUserDto.email,
            createUserDto.firstName,
            createUserDto.lastName,
          );

        user.viralLoopsPurchaser = false;
        user.viralLoopsInvited =
          await this.viralLoopsService.isViralLoopsPurchaser(
            createUserDto.email,
          );
        user.viralLoopsReferralCode = referralCode;
        user.viralLoopsReferrer = createUserDto.email;
      }

      const data = await queryRunner.manager.save(User, user);

      await queryRunner.commitTransaction();

      return plainToInstance(AdminUserDto, data, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();

      if (cognitoId) {
        await this.cognitoService.adminDeleteUser(cognitoId);
      }

      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async update(
    userId: number,
    updateUserDto: AdminUpdateUserDto,
  ): Promise<AdminUserDto> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const user = await this.findOne(userId);

      if (!user) {
        throw new NotFoundException('User not found');
      }

      if (updateUserDto.firstName) {
        user.firstName = updateUserDto.firstName;
      }

      if (updateUserDto.middleName) {
        user.middleName = updateUserDto.middleName;
      }

      if (updateUserDto.lastName) {
        user.lastName = updateUserDto.lastName;
      }

      if (updateUserDto.organizationSlug) {
        user.organization = await this.organizationService.findOneBySlug(
          updateUserDto.organizationSlug,
        );
      }

      if (updateUserDto.userTypeId) {
        user.userType = { id: updateUserDto.userTypeId } as UserType;
      }

      const cognitoData: AttributeType[] =
        this.generateUpdateCognitoObject(updateUserDto);

      await this.cognitoService.adminUpdateUserAttributes(
        user.cognitoUsername,
        cognitoData,
        user?.organization?.organizationShortName,
      );

      if (updateUserDto.email) {
        user.userEmail.email = updateUserDto.email;
        user.userEmail.validated = true;
        user.emailPendingVerification = null;
        await queryRunner.manager.save(UserEmail, user.userEmail);
      }

      if (updateUserDto.phone) {
        if (user.userPhone) {
          user.userPhone.phoneNumber = updateUserDto.phone;
          user.userPhone.validated = true;
          user.phonePendingVerification = null;
          await queryRunner.manager.save(UserPhone, user.userPhone);
        } else {
          const userPhone = new UserPhone();
          userPhone.phoneNumber = updateUserDto.phone;
          userPhone.validated = true;
          user.userPhone = await queryRunner.manager.save(UserPhone, userPhone);
        }
      }

      const data = await queryRunner.manager.save(User, user);

      await queryRunner.commitTransaction();

      return plainToInstance(AdminUserDto, data, {
        excludeExtraneousValues: true,
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async setUserEnabled(userId: number, enabled: boolean): Promise<StatusDto> {
    const user = await this.findOne(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    try {
      await this.cognitoService.setUserEnabled(user.cognitoUsername, enabled);

      await this.userRepository.update(user.id, {
        active: enabled,
        userLinkStatus: {
          id: enabled ? USER_LINK_STATUS.ACTIVE : USER_LINK_STATUS.INACTIVE,
        } as UserLinkStatus,
      });

      return { status: true } as StatusDto;
    } catch (err) {
      return {
        status: false,
        details: { message: err.message },
      } as StatusDto;
    }
  }

  async resetPassword(
    userId: number,
    organizationSlug: string = null,
  ): Promise<StatusDto> {
    const user = await this.findOne(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const cognitoUser = await this.cognitoService.getUserInfoByAdmin(
      user.cognitoUsername,
    );

    if (!cognitoUser) {
      throw new NotFoundException('User not found');
    }

    const uid = generateRandomString(10);

    this.eventEmitter.emit('auth.event', {
      event: 'admin-change-password',
      organization: user.organization.organizationShortName,
      user: user.id,
      data: {
        uid,
        step: 1,
        status: 'pending',
        message: 'ADMIN: Resetting user password init',
      },
    });

    const isEmailVerified = this.cognitoService.findAttributeValue(
      cognitoUser.UserAttributes,
      'email_verified',
    );

    try {
      if (isEmailVerified.toLocaleLowerCase() === 'false') {
        this.eventEmitter.emit('auth.event', {
          event: 'admin-change-password',
          organization: user.organization.organizationShortName,
          user: user.id,
          data: {
            uid,
            step: 2,
            status: 'pending',
            message: 'ADMIN: Resetting user password email verification',
          },
        });

        await this.cognitoService.adminUpdateUserAttributes(
          user.cognitoUsername,
          [{ Name: 'email_verified', Value: 'true' }],
        );

        // Sleep for 500 milliseconds
        await new Promise((resolve) => setTimeout(resolve, 500));
      }

      this.eventEmitter.emit('auth.event', {
        event: 'admin-change-password',
        organization: user.organization.organizationShortName,
        user: user.id,
        data: {
          uid,
          step: 3,
          status: 'pending',
          message: 'ADMIN: Resetting user password (password reset)',
        },
      });

      await this.cognitoService.adminResetPassword(
        user.cognitoUsername,
        organizationSlug || user?.organization?.organizationShortName,
      );

      if (isEmailVerified.toLocaleLowerCase() === 'false') {
        // Sleep for 500 milliseconds
        await new Promise((resolve) => setTimeout(resolve, 500));

        await this.cognitoService.adminUpdateUserAttributes(
          user.cognitoUsername,
          [{ Name: 'email_verified', Value: 'false' }],
        );

        this.eventEmitter.emit('auth.event', {
          event: 'admin-change-password',
          organization: user.organization.organizationShortName,
          user: user.id,
          data: {
            uid,
            step: 4,
            status: 'pending',
            message:
              'ADMIN: Resetting user password (email verification reset)',
          },
        });
      }

      await this.userRepository.update(user.id, {
        isPasswordExpired: false,
      });

      return { status: true } as StatusDto;
    } catch (err) {
      if (isEmailVerified.toLocaleLowerCase() === 'false') {
        await this.cognitoService.adminUpdateUserAttributes(
          user.cognitoUsername,
          [{ Name: 'email_verified', Value: 'false' }],
        );
      }

      this.eventEmitter.emit('auth.event', {
        event: 'admin-change-password',
        organization: user.organization.organizationShortName,
        user: user.id,
        data: {
          uid,
          step: 5,
          status: 'failed',
          message: `ADMIN: Resetting user password: ${err.message}`,
        },
      });

      return {
        status: false,
        details: { message: err.message },
      } as StatusDto;
    }
  }

  async setPasswordExpired(userId: number): Promise<StatusDto> {
    const user = await this.findOne(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const cognitoUser = await this.cognitoService.getUserInfoByAdmin(
      user.cognitoUsername,
    );

    if (!cognitoUser) {
      throw new NotFoundException('User not found');
    }

    try {
      await this.cognitoService.adminUpdateUserAttributes(
        user.cognitoUsername,
        [{ Name: 'custom:isPasswordExpired', Value: 'true' }],
      );

      await this.userRepository.update(user.id, {
        isPasswordExpired: true,
      });

      return { status: true } as StatusDto;
    } catch (err) {
      return {
        status: false,
        details: { message: err.message },
      } as StatusDto;
    }
  }

  async setPassword(userId: number, password: string): Promise<StatusDto> {
    const user = await this.findOne(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    try {
      const isValid = await this.passwordPolicyService.validatePassword(
        password,
        Number(user.userType.id),
      );

      if (!isValid) {
        throw new BadRequestException(
          'Password does not meet the policy requirements',
        );
      }

      await this.cognitoService.adminChangePassword(
        user.cognitoUsername,
        password,
      );

      await this.userRepository.update(user.id, {
        isPasswordExpired: false,
      });

      return { status: true } as StatusDto;
    } catch (err) {
      return {
        status: false,
        details: { message: err.message },
      } as StatusDto;
    }
  }

  async removeAccessCode(userId: number): Promise<StatusDto> {
    return await this.userService.removeAccessCode(userId);
  }

  async forceSetVerifiedAttributes(
    userId: number,
    attributes: Array<'email' | 'phone_number'> = ['email'],
  ): Promise<StatusDto> {
    const user = await this.findOne(userId);
    const cognitoUser = await this.cognitoService.getUserInfoByAdmin(
      user.cognitoUsername,
    );

    if (!user || !cognitoUser) {
      throw new NotFoundException('User not found');
    }

    if (attributes.includes('email')) {
      await this.cognitoService.adminVerifyUserAttribute(
        user.cognitoUsername,
        'email_verified',
        'true',
      );

      if (user.userEmail) {
        await this.userRepository.update(user.id, {
          emailPendingVerification: null,
        });

        await this.userEmailRepository.update(user.userEmail.id, {
          validated: true,
        });
      }
    }

    if (
      attributes.includes('phone_number') &&
      cognitoUser.UserAttributes.find(
        (attribute) => attribute.Name === 'phone_number',
      )
    ) {
      await this.cognitoService.adminVerifyUserAttribute(
        user.cognitoUsername,
        'phone_number_verified',
        'true',
      );

      if (user.userPhone) {
        await this.userRepository.update(user.id, {
          phonePendingVerification: null,
        });

        await this.userPhoneRepository.update(user.userPhone.id, {
          validated: true,
        });
      }
    }

    return { status: true } as StatusDto;
  }

  async resetAccessCode(
    userId: number,
    accessCode?: string,
  ): Promise<StatusDto> {
    return await this.userService.resetAccessCode(userId, accessCode);
  }

  async forceLogout(userId: number): Promise<StatusDto> {
    const user = await this.findOne(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.cognitoService.adminUserGlobalSignOut(user.cognitoId);

    return { status: true } as StatusDto;
  }

  async createRelationship(
    createUserRelationshipDto: AdminCreateUserRelationshipDto,
  ): Promise<StatusDto> {
    const parent = await this.findOne(createUserRelationshipDto.parentId);
    const student = await this.findOne(createUserRelationshipDto.studentId);

    if (!parent) {
      throw new NotFoundException('Parent not found');
    }

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    if (!student.parentGuardianEmail && parent.userEmail.email) {
      await this.userRepository.update(student.id, {
        parentGuardianEmail: parent.userEmail.email,
      });
    }

    await this.userLinkService.createRelationship(createUserRelationshipDto);

    return { status: true } as StatusDto;
  }

  generateUpdateCognitoObject(
    data: AdminCreateUserDto | AdminUpdateUserDto,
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

    if (data.dateOfBirth) {
      output.push({
        Name: 'birthdate',
        Value: data.dateOfBirth,
      });
    }

    if (data.userTypeId) {
      output.push({
        Name: 'custom:user_type',
        Value: data.userTypeId.toString(),
      });
    }

    return output;
  }

  private async updateUserTypeAndRole(
    userId: number,
    userTypeId: number,
    userRoleTypeId: number,
    queryRunner: any,
    organization?: OrganizationDto,
  ): Promise<AdminUserDto> {
    const user = await this.findOne(userId, organization);
    const currentUserId = this.userContext.getID();

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Update user type
    await queryRunner.manager.update(User, userId, {
      userType: { id: userTypeId } as UserType,
    });

    // Check if role already exists
    const existingRole = await queryRunner.manager.findOne(UserRole, {
      where: {
        user: { id: userId },
        userRoleType: { id: userRoleTypeId },
        deletedAt: null,
      },
    });

    // Add new user role only if it doesn't exist
    if (!existingRole) {
      await queryRunner.manager.insert(UserRole, {
        user: { id: userId },
        userRoleType: {
          id: userRoleTypeId,
        } as UserRoleType,
        creationUser: { id: currentUserId },
      });
    }

    // Update Cognito attributes and activate user
    await this.cognitoService.adminUpdateUserAttributes(
      user.cognitoUsername,
      [
        {
          Name: 'custom:user_type',
          Value: userTypeId.toString(),
        },
        {
          Name: 'email_verified',
          Value: 'true',
        },
      ],
      organization?.organizationShortName,
    );

    await this.cognitoService.setUserEnabled(user.cognitoUsername, true);

    return user;
  }

  async grantLetterlyAdmin(userId: number): Promise<StatusDto> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      await this.updateUserTypeAndRole(
        userId,
        USER_TYPE.LETTERLY_ADMINISTRATOR,
        USER_ROLE_TYPE.LETTERLY_ADMINISTRATOR,
        queryRunner,
      );

      await queryRunner.commitTransaction();

      return {
        status: true,
        details: {
          message: 'Successfully granted Letterly administrator privileges',
        },
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      return {
        status: false,
        details: { message: error.message },
      };
    } finally {
      await queryRunner.release();
    }
  }

  async grantLocalSuperAdmin(
    userId: number,
    organization?: OrganizationDto,
  ): Promise<StatusDto> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      if (organization) {
        await this.canGrantAdminRoles(organization);
      }

      await this.updateUserTypeAndRole(
        userId,
        USER_TYPE.SUPER_ADMINISTRATOR,
        USER_ROLE_TYPE.SUPER_ADMINISTRATOR,
        queryRunner,
        organization,
      );

      await queryRunner.commitTransaction();

      return {
        status: true,
        details: {
          message: 'Successfully granted Local Super administrator privileges',
        },
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      return {
        status: false,
        details: { message: error.message },
      };
    } finally {
      await queryRunner.release();
    }
  }

  async grantLocalAdmin(
    userId: number,
    organization?: OrganizationDto,
  ): Promise<StatusDto> {
    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      if (organization) {
        await this.canGrantAdminRoles(organization);
      }

      await this.updateUserTypeAndRole(
        userId,
        USER_TYPE.ADMINISTRATOR,
        USER_ROLE_TYPE.ADMINISTRATOR,
        queryRunner,
        organization,
      );

      await this.resetPassword(userId, organization?.organizationShortName);

      await queryRunner.commitTransaction();

      return {
        status: true,
        details: {
          message: 'Successfully granted Local administrator privileges',
        },
      };
    } catch (error) {
      await queryRunner.rollbackTransaction();
      return {
        status: false,
        details: { message: error.message },
      };
    } finally {
      await queryRunner.release();
    }
  }

  private async canGrantAdminRoles(organization: OrganizationDto) {
    const currentUserTypeId = this.userContext.getUserTypeId();

    if (Number(currentUserTypeId) === USER_TYPE.LETTERLY_ADMINISTRATOR) {
      return;
    }

    const currentUser = await this.findOne(
      this.userContext.getID(),
      organization,
    );

    if (
      !currentUser ||
      Number(currentUser.userType.id) !== USER_TYPE.SUPER_ADMINISTRATOR
    ) {
      throw new NotFoundException(
        'User is not a super administrator of the organization',
      );
    }
  }

  async cleanUpStudentStatistics(
    organization: OrganizationDto,
    studentId: number,
    queryRunner?: QueryRunner,
  ) {
    const shouldManageTransaction = !queryRunner;

    // Do it in transaction
    if (shouldManageTransaction) {
      queryRunner =
        this.userRepository.manager.connection.createQueryRunner('master');
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      // Remove matrix as a first one
      const matrixQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(Matrix)
        .where('organization = :orgId', { orgId: organization.id })
        .andWhere('"studentId" = :studentId', { studentId })
        .getSql();

      await queryRunner.manager.query(matrixQuery, [
        organization.id,
        studentId,
      ]);

      // Remove statistic rubrics
      const rubricQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(StatisticRubric)
        .where('organization = :orgId', { orgId: organization.id })
        .andWhere(
          '"statisticId" IN (SELECT id FROM "public"."statistic" WHERE "studentId" = :studentId)',
          { studentId },
        )
        .getSql();

      await queryRunner.manager.query(rubricQuery, [
        organization.id,
        studentId,
      ]);

      // Remove statistics
      const statisticQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(Statistic)
        .where('"organizationId" = :orgId', { orgId: organization.id })
        .andWhere('"studentId" = :studentId', { studentId })
        .getSql();

      await queryRunner.manager.query(statisticQuery, [
        organization.id,
        studentId,
      ]);

      // Remove statistic trends
      const trendQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(StatisticTrend)
        .where('"organizationId" = :orgId', { orgId: organization.id })
        .andWhere('"userId" = :studentId', { studentId })
        .getSql();

      await queryRunner.manager.query(trendQuery, [organization.id, studentId]);

      // Remove statistic trend items
      const trendItemQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(StatisticTrendItem)
        .where('"organizationId" = :orgId', { orgId: organization.id })
        .andWhere('"studentId" = :studentId', { studentId })
        .getSql();

      await queryRunner.manager.query(trendItemQuery, [
        organization.id,
        studentId,
      ]);

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return {
        status: true,
        details: {
          message: 'Student statistics cleaned up successfully',
        },
      };
    } catch (error) {
      if (shouldManageTransaction && queryRunner.isTransactionActive) {
        await queryRunner.rollbackTransaction();
      }
      throw error;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async cleanUpStudentStudentData(
    organization: OrganizationDto,
    studentId: number,
    queryRunner?: QueryRunner,
  ) {
    const shouldManageTransaction = !queryRunner;

    // Do it in transaction
    if (shouldManageTransaction) {
      queryRunner =
        this.userRepository.manager.connection.createQueryRunner('master');
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      // Await for the stats cleanup
      await this.cleanUpStudentStatistics(organization, studentId, queryRunner);

      // User course
      const userCourseQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(UserCourse)
        .where('"userId" = :studentId AND "organizationId" = :orgId', {
          studentId,
          orgId: organization.id,
        })
        .getSql();

      await queryRunner.manager.query(userCourseQuery, [
        studentId,
        organization.id,
      ]);

      // Remove user payment
      const userPaymentQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(UserPayment)
        .where('"userId" = :studentId', { studentId })
        .getSql();

      await queryRunner.manager.query(userPaymentQuery, [studentId]);

      // Student class statuses
      const studentClassStatusQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(StudentClassStatus)
        .where('"userId" = :studentId AND "organizationId" = :orgId', {
          studentId,
          orgId: organization.id,
        })
        .getSql();

      await queryRunner.manager.query(studentClassStatusQuery, [
        studentId,
        organization.id,
      ]);

      // Remove user link for classes
      const userClassLinkQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(UserLink)
        .where(
          '"fromId" = :studentId AND "userLinkObjectTypeId" = (SELECT id FROM "public"."user_link_object_type" WHERE "code" = :userLinkObjectTypeCode) AND "userLinkTypeId" = :userLinkTypeId',
          {
            studentId,
            userLinkObjectTypeCode: USER_LINK_OBJECT_TYPE.CLASSES,
            userLinkTypeId: USER_LINK_TYPE.STUDENT_CLASS,
          },
        )
        .getSql();

      await queryRunner.manager.query(userClassLinkQuery, [
        studentId,
        USER_LINK_OBJECT_TYPE.CLASSES,
        USER_LINK_TYPE.STUDENT_CLASS,
      ]);

      // Student lesson statuses
      const studentLessonStatusQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(StudentLessonStatus)
        .where('"userId" = :studentId AND "organizationId" = :orgId', {
          studentId,
          orgId: organization.id,
        })
        .getSql();

      await queryRunner.manager.query(studentLessonStatusQuery, [
        studentId,
        organization.id,
      ]);

      // Remove user link for class topics
      const userLinkClassTopicQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(UserLink)
        .where(
          '"fromId" = :studentId AND "userLinkObjectTypeId" = (SELECT id FROM "public"."user_link_object_type" WHERE "code" = :userLinkObjectTypeCode) AND "userLinkTypeId" = :userLinkTypeId',
          {
            studentId,
            userLinkObjectTypeCode: USER_LINK_OBJECT_TYPE.CLASSTOPIC,
            userLinkTypeId: USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
          },
        )
        .getSql();

      await queryRunner.manager.query(userLinkClassTopicQuery, [
        studentId,
        USER_LINK_OBJECT_TYPE.CLASSTOPIC,
        USER_LINK_TYPE.STUDENT_CLASS_TOPIC,
      ]);

      // Remove assignment statuses
      const assignmentStatusQuery = queryRunner.manager
        .createQueryBuilder()
        .delete()
        .from(AssignmentStatus)
        .where('"userId" = :studentId', {
          studentId,
        })
        .getSql();

      await queryRunner.manager.query(assignmentStatusQuery, [studentId]);

      // As a first we need to get list of submissions to delete
      const submissionsQuery = queryRunner.manager
        .createQueryBuilder()
        .select('submission.id')
        .from(Submission, 'submission')
        .where('"studentId" = :studentId', {
          studentId,
        })
        .getSql();

      const submissions = await queryRunner.manager.query(submissionsQuery, [
        studentId,
      ]);

      if (submissions.length > 0) {
        // Remove feedback knowledge points
        const feedbackKnowledgePointQuery = queryRunner.manager
          .createQueryBuilder()
          .delete()
          .from(FeedbackKnowledgePoint)
          .where('"submissionId" IN (:...submissionIds)', {
            submissionIds: submissions.map(
              (submission) => submission.submission_id,
            ),
          })
          .getSql();

        await queryRunner.manager.query(
          feedbackKnowledgePointQuery,
          submissions.map((submission) => submission.submission_id),
        );

        // Remove feedback grades
        const feedbackGradeQuery = queryRunner.manager
          .createQueryBuilder()
          .delete()
          .from(FeedbackGrade)
          .where('"submissionId" IN (:...submissionIds)', {
            submissionIds: submissions.map(
              (submission) => submission.submission_id,
            ),
          })
          .getSql();

        await queryRunner.manager.query(
          feedbackGradeQuery,
          submissions.map((submission) => submission.submission_id),
        );

        // Remove all email of events of submissions
        const emailIdsQuery = queryRunner.manager
          .getRepository(Email)
          .createQueryBuilder('email')
          .select('email.id')
          .innerJoin('email.event', 'event')
          .innerJoin('event.eventRecordType', 'eventRecordType')
          .where('event.relatedRecordId IN (:...submissionIds)', {
            submissionIds: submissions.map(
              (submission) => submission.submission_id,
            ),
          })
          .andWhere('eventRecordType.id IN (:...eventRecordTypeIds)', {
            eventRecordTypeIds: [
              EVENT_RECORD_TYPE.SUBMISSION.NEW_RECORD,
              EVENT_RECORD_TYPE.SUBMISSION.UPDATE_RECORD,
              EVENT_RECORD_TYPE.SUBMISSION.DELETE_RECORD,
              EVENT_RECORD_TYPE.SUBMISSION.TIMER_EXPIRE_36_H,
              EVENT_RECORD_TYPE.SUBMISSION.TIMER_EXPIRE_48_H,
            ],
          });

        const emailIds = await emailIdsQuery.getMany();

        await queryRunner.manager.delete(Email, {
          id: In(emailIds.map((email) => email.id)),
        });

        // Remove all events of submissions
        await queryRunner.manager.delete(Event, {
          relatedRecordId: In(
            submissions.map((submission) => submission.submission_id),
          ),
          eventRecordType: {
            id: EVENT_RECORD_TYPE.SUBMISSION.NEW_RECORD,
          },
        });

        // Remove all submissions
        await queryRunner.manager.delete(Submission, {
          id: In(submissions.map((submission) => submission.submission_id)),
        });
      }

      if (shouldManageTransaction) {
        await queryRunner.commitTransaction();
      }

      return {
        status: true,
        details: {
          message: 'Student data cleaned up successfully',
        },
      };
    } catch (error) {
      if (shouldManageTransaction && queryRunner.isTransactionActive) {
        await queryRunner.rollbackTransaction();
      }
      throw error;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async deleteUser(userId: number): Promise<void> {
    const user = await this.findOne(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.userRepository.update(userId, {
      active: false,
    });

    await this.cognitoService.adminDeleteUser(user.cognitoId);

    await this.userRepository.softDelete(userId);
  }
}
