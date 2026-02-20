import {
  Injectable,
  NotFoundException,
  Logger,
  BadRequestException,
} from '@nestjs/common';
import { MoreThan, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../entities/user.entity';
import { ConfigService } from '@nestjs/config';
import { UserEmail } from '../../entities/user-email.entity';
import { UserPhone } from '../../entities/user-phone.entity';
import { USER_TYPE } from '../../constants/user-type.constant';
import { UserType } from '../../entities/user-type.entity';
import { REGISTRATION_TYPE } from '../../constants/registration-type.entity';
import { RegistrationType } from '../../entities/registration-type.entity';
import {
  generateCognitoUsername,
  generateRandomString,
} from '../../../helpers/string';
import { HouseholdService } from '../household/household.service';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { Household } from '../../entities/household.entity';
import { UserAnswer } from '../../entities/user-answer.entity';
import { UserQuestion } from '../../entities/user-question.entity';
import { Organization } from '../../../organizations/entities/organization.entity';
import { CognitoService } from '../../../aws/services/cognito.service';
import {
  AttributeType,
  SignUpCommandOutput,
} from '@aws-sdk/client-cognito-identity-provider';
import { USER_LINK_STATUS } from '../../constants/user-link-status.constant';
import { UserLinkStatus } from '../../entities/user-link-status.entity';
import { StatusDto } from '../../../common/dto/status.dto';
import { plainToClass } from 'class-transformer';
import { UserDetailsByRegistrationCodeDto } from '../../dto/onboarding/user-details-by-registration-code.dto';
import { PostRegisterParentDto } from '../../dto/onboarding/post-register-parent.dto';
import { PostRegisterCoachDto } from '../../dto/onboarding/post-register-coach.dto';
import { PostRegisterStudentDto } from '../../dto/onboarding/post-register-student.dto';
import { PostRegisterLocalAdministratorDto } from '../../dto/onboarding/post-register-local-administrator.dto';
import { UserService } from '../user/user.service';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { EventUserCognitoCreatedDto } from '../../dto/user-cognito-event.dto';
import { ViralLoopsService } from '../../../viral-loops/services/viral-loops.service';
import { differenceInYears } from 'date-fns';
import { TimezoneService } from '../../../common/services/timezone.service';
import { EmailService } from '../../../emails/services/email.service';
import { generateCognitoPassword } from '../../../helpers/string';
import { SspCreateUserDto } from '../../../single-purchase-page/users/dto/create-user.dto';

@Injectable()
export class OnboardingService {
  private readonly logger = new Logger(OnboardingService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService,
    private readonly householdService: HouseholdService,
    private readonly languageContext: LanguageContext,
    private readonly cognitoService: CognitoService,
    private readonly userService: UserService,
    private readonly eventsService: EventEmitter2,
    private readonly emailService: EmailService,
    private readonly viralLoopsService: ViralLoopsService,
    private readonly timezoneService: TimezoneService,
  ) {}

  async createStudent(
    organization: OrganizationDto,
    registerStudentDto: PostRegisterStudentDto,
  ) {
    await this.ifUserExists(
      registerStudentDto.firstName,
      registerStudentDto.lastName,
      registerStudentDto.email,
      registerStudentDto.middleName,
      registerStudentDto.suffix,
    );

    return await this.userRepository.manager.transaction(
      async (transactionalEntityManager) => {
        const user = new User();

        user.firstName = registerStudentDto.firstName;

        if (registerStudentDto.middleName) {
          user.middleName = registerStudentDto.middleName;
        }

        if (registerStudentDto.suffix) {
          user.suffix = registerStudentDto.suffix;
        }

        if (registerStudentDto.timezone) {
          const timezone = await this.timezoneService.findByCode(
            registerStudentDto.timezone,
          );
          user.timeZone = timezone;
        }

        if (registerStudentDto.termsAccepted) {
          user.termsAcceptedAt = new Date();
        }

        if (registerStudentDto.smsAccepted) {
          user.smsAcceptedAt = new Date();
        }

        if (registerStudentDto.dateOfBirth) {
          const dateOfBirth = new Date(registerStudentDto.dateOfBirth);
          const age = differenceInYears(new Date(), dateOfBirth);
          if (age < 13) {
            throw new BadRequestException(
              'Student must be at least 13 years old',
            );
          }
          user.dateOfBirth = dateOfBirth;
        }

        user.lastName = registerStudentDto.lastName;
        user.registrationCode = generateRandomString(25);
        user.userType = { id: USER_TYPE.STUDENT } as UserType;
        user.organization = { id: organization.id } as Organization;
        user.active = false;

        user.userLinkStatus = {
          id: USER_LINK_STATUS.INACTIVE,
        } as UserLinkStatus;
        user.registrationType = {
          id: REGISTRATION_TYPE.STUDENT_ONBOARDING,
        } as RegistrationType;

        const household = await this.householdService.create(organization, {
          householdName:
            user.lastName +
            '-' +
            generateRandomString(6, {
              withLower: false,
              withNumbers: true,
              withCaps: false,
              withSymbols: false,
            }),
          languageId: this.languageContext.getLanguage().id,
        });

        user.household = household as Household;

        const userEmail = new UserEmail();
        userEmail.email = registerStudentDto.email?.toLowerCase();
        userEmail.validated = false;
        user.emailPendingVerification = true;
        user.userEmail = await transactionalEntityManager.save(userEmail);

        // TODO: Check email terms acceptance and save the date of acceptance

        if (registerStudentDto.phone) {
          // TODO: Check phone terms acceptance and save the date of acceptance
          const userPhone = new UserPhone();
          user.phonePendingVerification = true;
          userPhone.phoneNumber = registerStudentDto.phone;
          user.userPhone = await transactionalEntityManager.save(userPhone);
        }

        const { referralCode } =
          await this.viralLoopsService.getCampaignParticipant(
            registerStudentDto.email?.toLowerCase(),
            registerStudentDto.firstName,
            registerStudentDto.lastName,
          );

        user.viralLoopsPurchaser = true;
        user.viralLoopsInvited =
          await this.viralLoopsService.isViralLoopsPurchaser(
            registerStudentDto.email?.toLowerCase(),
          );
        user.viralLoopsReferralCode = referralCode;
        user.viralLoopsReferrer = registerStudentDto.email;

        await this.viralLoopsService.addSuccessfulReferral(
          registerStudentDto.email?.toLowerCase(),
        );

        const cognitoResponse = await this.registerInCognito(
          organization,
          user,
          registerStudentDto.password,
        );

        this.eventsService.emit('user.cognito-created', {
          organizationId: organization.id,
          organizationSlug: organization.organizationShortName,
          cognitoId: cognitoResponse.UserSub,
          userId: user.id,
          password: registerStudentDto.password,
          email: registerStudentDto.email?.toLowerCase(),
          phone_number: registerStudentDto?.phone,
        });

        user.cognitoId = user.cognitoUsername = cognitoResponse.UserSub;

        const data = await transactionalEntityManager.save(user);

        if (registerStudentDto.userAnswers) {
          for (const [question, answer] of Object.entries(
            registerStudentDto.userAnswers,
          )) {
            if (question && answer && !isNaN(Number(question))) {
              const userAnswer = new UserAnswer();
              userAnswer.user = { id: data.id } as User;
              userAnswer.question = { id: parseInt(question) } as UserQuestion;
              userAnswer.answer = answer.join(',');
              userAnswer.organization = { id: organization.id } as Organization;
              await transactionalEntityManager.save(userAnswer);
            }
          }
        }

        return data;
      },
    );
  }

  async createParent(
    organization: OrganizationDto,
    registerParentDto: PostRegisterParentDto,
  ) {
    await this.ifUserExists(
      registerParentDto.firstName,
      registerParentDto.lastName,
      registerParentDto.email,
      registerParentDto.middleName,
      registerParentDto.suffix,
    );

    return await this.userRepository.manager.transaction(
      async (transactionalEntityManager) => {
        const user = new User();

        user.firstName = registerParentDto.firstName;

        if (registerParentDto.middleName) {
          user.middleName = registerParentDto.middleName;
        }

        if (registerParentDto.suffix) {
          user.suffix = registerParentDto.suffix;
        }

        user.lastName = registerParentDto.lastName;
        user.registrationCode = generateRandomString(25);
        user.userType = { id: USER_TYPE.PARENT } as UserType;
        user.organization = { id: organization.id } as Organization;
        user.active = false;

        user.userLinkStatus = {
          id: USER_LINK_STATUS.INACTIVE,
        } as UserLinkStatus;
        user.registrationType = {
          id: REGISTRATION_TYPE.PARENT_ONBOARDING,
        } as RegistrationType;

        const household = await this.householdService.create(organization, {
          householdName:
            user.lastName +
            '-' +
            generateRandomString(6, {
              withLower: false,
              withNumbers: true,
              withCaps: false,
              withSymbols: false,
            }),
          languageId: this.languageContext.getLanguage().id,
        });

        user.household = household as Household;

        const userEmail = new UserEmail();
        userEmail.email = registerParentDto.email;
        userEmail.validated = false;
        user.emailPendingVerification = true;
        user.userEmail = await transactionalEntityManager.save(userEmail);

        if (registerParentDto.termsAccepted) {
          user.termsAcceptedAt = new Date();
        }

        if (registerParentDto.smsAccepted) {
          user.smsAcceptedAt = new Date();
        }

        if (registerParentDto.phone) {
          const userPhone = new UserPhone();
          user.phonePendingVerification = true;
          userPhone.phoneNumber = registerParentDto.phone;
          user.userPhone = await transactionalEntityManager.save(userPhone);
        }

        const { referralCode } =
          await this.viralLoopsService.getCampaignParticipant(
            registerParentDto.email?.toLowerCase(),
            registerParentDto.firstName,
            registerParentDto.lastName,
          );

        user.viralLoopsPurchaser = true;
        user.viralLoopsInvited =
          await this.viralLoopsService.isViralLoopsPurchaser(
            registerParentDto.email?.toLowerCase(),
          );
        user.viralLoopsReferralCode = referralCode;
        user.viralLoopsReferrer = registerParentDto.email;

        await this.viralLoopsService.addSuccessfulReferral(
          registerParentDto.email?.toLowerCase(),
        );

        const cognitoResponse = await this.registerInCognito(
          organization,
          user,
          registerParentDto.password,
        );

        this.eventsService.emit('user.cognito-created', {
          organizationId: organization.id,
          organizationSlug: organization.organizationShortName,
          cognitoId: cognitoResponse.UserSub,
          userId: user.id,
          password: registerParentDto.password,
          email: registerParentDto.email?.toLowerCase(),
          phone_number: registerParentDto?.phone,
        });

        user.cognitoId = user.cognitoUsername = cognitoResponse.UserSub;

        const data = await transactionalEntityManager.save(user);

        if (registerParentDto.userAnswers) {
          for (const [question, answer] of Object.entries(
            registerParentDto.userAnswers,
          )) {
            if (question && answer && !isNaN(Number(question))) {
              const userAnswer = new UserAnswer();
              userAnswer.user = { id: data.id } as User;
              userAnswer.question = { id: parseInt(question) } as UserQuestion;
              userAnswer.answer = answer.join(',');
              userAnswer.organization = { id: organization.id } as Organization;
              await transactionalEntityManager.save(userAnswer);
            }
          }
        }

        return data;
      },
    );
  }

  async createCoach(
    organization: OrganizationDto,
    registerCoachDto: PostRegisterCoachDto,
  ) {
    await this.ifUserExists(
      registerCoachDto.firstName,
      registerCoachDto.lastName,
      registerCoachDto.email,
      registerCoachDto.middleName,
      registerCoachDto.suffix,
    );

    return await this.userRepository.manager.transaction(
      async (transactionalEntityManager) => {
        const user = new User();

        user.firstName = registerCoachDto.firstName;

        if (registerCoachDto.middleName) {
          user.middleName = registerCoachDto.middleName;
        }
        if (registerCoachDto.suffix) {
          user.suffix = registerCoachDto.suffix;
        }

        user.lastName = registerCoachDto.lastName;
        user.registrationCode = generateRandomString(25);
        user.userType = { id: USER_TYPE.COACH } as UserType;
        user.organization = { id: organization.id } as Organization;
        user.active = false;
        user.userLinkStatus = {
          id: USER_LINK_STATUS.INACTIVE,
        } as UserLinkStatus;
        user.registrationType = {
          id: REGISTRATION_TYPE.COACH_ONBOARDING,
        } as RegistrationType;

        const userEmail = new UserEmail();
        userEmail.email = registerCoachDto.email;
        userEmail.validated = false;
        user.emailPendingVerification = true;
        user.userEmail = await transactionalEntityManager.save(userEmail);

        if (registerCoachDto.termsAccepted) {
          user.termsAcceptedAt = new Date();
        }

        if (registerCoachDto.smsAccepted) {
          user.smsAcceptedAt = new Date();
        }

        if (registerCoachDto.phone) {
          const userPhone = new UserPhone();
          userPhone.phoneNumber = registerCoachDto.phone;
          userPhone.validated = false;
          user.phonePendingVerification = true;
          user.userPhone = await transactionalEntityManager.save(userPhone);
        }

        const cognitoResponse = await this.registerInCognito(
          organization,
          user,
          registerCoachDto.password,
        );

        this.eventsService.emit('user.cognito-created', {
          organizationId: organization.id,
          organizationSlug: organization.organizationShortName,
          cognitoId: cognitoResponse.UserSub,
          password: registerCoachDto.password,
          userId: user.id,
          email: registerCoachDto.email,
          phone_number: registerCoachDto?.phone,
        });

        user.cognitoId = user.cognitoUsername = cognitoResponse.UserSub;

        return await transactionalEntityManager.save(user);
      },
    );
  }

  async createLocalAdministrator(
    organization: OrganizationDto,
    registerLocalAdministratorDto: PostRegisterLocalAdministratorDto,
  ) {
    await this.ifUserExists(
      registerLocalAdministratorDto.firstName,
      registerLocalAdministratorDto.lastName,
      registerLocalAdministratorDto.email?.toLowerCase(),
      registerLocalAdministratorDto.middleName,
      registerLocalAdministratorDto.suffix,
    );

    return await this.userRepository.manager.transaction(
      async (transactionalEntityManager) => {
        const user = new User();

        user.firstName = registerLocalAdministratorDto.firstName;

        if (registerLocalAdministratorDto.middleName) {
          user.middleName = registerLocalAdministratorDto.middleName;
        }
        if (registerLocalAdministratorDto.suffix) {
          user.suffix = registerLocalAdministratorDto.suffix;
        }

        user.lastName = registerLocalAdministratorDto.lastName;
        user.registrationCode = generateRandomString(25);
        user.userType = { id: USER_TYPE.ADMINISTRATOR } as UserType;
        user.organization = { id: organization.id } as Organization;
        user.active = false;
        user.userLinkStatus = {
          id: USER_LINK_STATUS.INACTIVE,
        } as UserLinkStatus;
        user.registrationType = {
          id: REGISTRATION_TYPE.LOCAL_ADMIN_ONBOARDING,
        } as RegistrationType;

        const userEmail = new UserEmail();
        userEmail.email = registerLocalAdministratorDto.email;
        userEmail.validated = false;
        user.emailPendingVerification = true;
        user.userEmail = await transactionalEntityManager.save(userEmail);

        if (registerLocalAdministratorDto.termsAccepted) {
          user.termsAcceptedAt = new Date();
        }

        if (registerLocalAdministratorDto.smsAccepted) {
          user.smsAcceptedAt = new Date();
        }

        if (registerLocalAdministratorDto.phone) {
          const userPhone = new UserPhone();
          userPhone.phoneNumber = registerLocalAdministratorDto.phone;
          userPhone.validated = false;
          user.phonePendingVerification = true;
          user.userPhone = await transactionalEntityManager.save(userPhone);
        }

        const cognitoPassword = generateCognitoPassword();

        const cognitoResponse = await this.registerInCognito(
          organization,
          user,
          cognitoPassword,
        );

        // Disable the user in cognito until the super administrator confirms this user
        await this.cognitoService.setUserEnabled(
          cognitoResponse.UserSub,
          false,
        );

        this.eventsService.emit('user.cognito-created', {
          organizationId: organization.id,
          organizationSlug: organization.organizationShortName,
          cognitoId: cognitoResponse.UserSub,
          password: cognitoPassword,
          userId: user.id,
          email: registerLocalAdministratorDto.email?.toLowerCase(),
          phone_number: registerLocalAdministratorDto?.phone,
        });

        user.cognitoId = user.cognitoUsername = cognitoResponse.UserSub;

        // Send notification to super administrator
        await this.emailService.sendLocalAdministratorCreatedNotification(
          organization,
          user,
        );

        return await transactionalEntityManager.save(user);
      },
    );
  }

  async registerInCognito(
    organization: OrganizationDto,
    user: User,
    password: string,
  ): Promise<SignUpCommandOutput> {
    const nickname = generateCognitoUsername(user.firstName, user.lastName);

    const data: AttributeType[] = [
      {
        Name: 'given_name',
        Value: user.firstName,
      },
      {
        Name: 'family_name',
        Value: user.lastName,
      },
      {
        Name: 'custom:org',
        Value: organization.organizationShortName,
      },
      {
        Name: 'custom:user_type',
        Value: user.userType.id.toString(),
      },
      {
        Name: 'nickname',
        Value: nickname,
      },
      {
        Name: 'email',
        Value: user.userEmail.email,
      },
    ];

    if (user.userPhone) {
      data.push({
        Name: 'phone_number',
        Value: user.userPhone.phoneNumber,
      });
    }

    if (user.middleName) {
      data.push({
        Name: 'middle_name',
        Value: user.middleName,
      });
    }

    try {
      return await this.cognitoService.registerUser(
        user.userEmail.email,
        password,
        organization.organizationShortName,
        data,
      );
    } catch (error) {
      if (
        error.name === 'CredentialsProviderError' ||
        error.message?.includes?.('Could not load credentials')
      ) {
        throw new BadRequestException(
          'Signup is not available: AWS Cognito is not configured for this environment. ' +
            'Set AWS_COGNITO_USER_POOL_ID, AWS_COGNITO_CLIENT_ID, AWS_ACCESS_KEY_ID, and AWS_SECRET_ACCESS_KEY in the backend .env file.',
        );
      }
      throw error;
    }
  }

  async findUserByEmail(
    organization: OrganizationDto,
    email: string,
    userTypeId?: number,
  ) {
    return await this.userRepository.findOne({
      where: {
        userEmail: { email },
        organization: { id: organization.id },
        ...(userTypeId && { userType: { id: userTypeId } }),
      },
    });
  }

  async confirmSignUp(
    username: string,
    code: string,
    deliveryMedium: 'EMAIL' | 'SMS' = 'EMAIL',
  ) {
    return await this.userRepository.manager.transaction(
      async (transactionalEntityManager) => {
        try {
          const user = await this.cognitoService.getUserInfoByAdmin(username);

          if (!user) {
            throw new NotFoundException('User not found');
          }

          await this.cognitoService.confirmSignUp(username, code);

          const localUser = await this.userRepository.findOne({
            where: { cognitoId: user.Username },
            relations: ['userLinkStatus'],
          });

          if (!localUser) {
            throw new NotFoundException('Local user not found');
          }

          localUser.active = true;

          localUser.userLinkStatus = {
            id: USER_LINK_STATUS.ACTIVE,
          } as UserLinkStatus;

          await transactionalEntityManager.save(localUser);
        } catch (err) {
          return { status: false, message: err.message };
        }

        return { status: true };
      },
    );
  }

  async resendConfirmationCode(
    username: string,
    deliveryMedium: 'EMAIL' | 'SMS' = 'EMAIL',
  ): Promise<StatusDto> {
    try {
      await this.cognitoService.resendConfirmationCode(
        username,
        deliveryMedium,
      );

      return { status: true } as StatusDto;
    } catch (err) {
      return { status: false, details: err.message };
    }
  }

  async resendConfirmationCodeEmail(
    organization: OrganizationDto,
    username: string,
  ) {
    return await this.userService.resendStaticEmailConfirmationCode(
      organization,
      username,
    );
  }

  async resendConfirmationCodePhone(
    organization: OrganizationDto,
    username: string,
  ) {
    return await this.userService.resendStaticPhoneConfirmationCode(
      organization,
      username,
    );
  }

  async detailsByIdentityCode(
    organization: OrganizationDto,
    identityCode: string,
  ) {
    const user = await this.userRepository.findOne({
      where: {
        cognitoId: identityCode,
        organization: { id: organization.id },
        createdAt: MoreThan(new Date(Date.now() - 1000 * 60 * 60 * 24 * 7)),
      },
      relations: ['userType', 'organization', 'userEmail', 'userPhone'],
    });

    if (!user) {
      return null;
    }

    return plainToClass(UserDetailsByRegistrationCodeDto, user, {
      excludeExtraneousValues: true,
    });
  }

  async ifUserExists(
    firstName: string,
    lastName: string,
    email: string,
    middleName?: string,
    suffix?: string,
  ): Promise<boolean> {
    const user = await this.userRepository.findOne({
      where: {
        firstName,
        lastName,
        middleName,
        suffix,
      },
      relations: ['userEmail'],
    });

    const cognitoUser = await this.cognitoService.getUserInfoByAdmin(email);

    if (cognitoUser !== false) {
      throw new BadRequestException(
        'Your account already exists, you can login using your password. If the password is forgotten, use the forgotten password link',
      );
    }

    if (user) {
      if (user.userEmail.email === email) {
        throw new BadRequestException(
          'Your account already exists, you can login using your password. If the password is forgotten, use the forgotten password link',
        );
      } else {
        throw new BadRequestException(
          'Someone else has used your exact name, please call Letterly support',
        );
      }
    }

    return true;
  }

  async createGenericUser(
    organization: OrganizationDto,
    registerStudentDto: SspCreateUserDto,
  ) {
    return await this.userRepository.manager.transaction(
      async (transactionalEntityManager) => {
        const user = new User();

        user.firstName = registerStudentDto.firstName;

        if (
          registerStudentDto.dateOfBirth &&
          Number(registerStudentDto.userTypeId) === USER_TYPE.STUDENT
        ) {
          const dateOfBirth = new Date(registerStudentDto.dateOfBirth);
          const age = differenceInYears(new Date(), dateOfBirth);

          if (age < 4) {
            throw new BadRequestException(
              'Student must be at least 4 years old',
            );
          }
          user.dateOfBirth = dateOfBirth;
        }

        user.lastName = registerStudentDto.lastName;
        user.registrationCode = generateRandomString(25);
        user.userType = { id: registerStudentDto.userTypeId } as UserType;
        user.organization = { id: organization.id } as Organization;
        user.active = true;

        user.userLinkStatus = {
          id: USER_LINK_STATUS.ACTIVE,
        } as UserLinkStatus;

        const household = await this.householdService.create(organization, {
          householdName:
            user.lastName +
            '-' +
            generateRandomString(6, {
              withLower: false,
              withNumbers: true,
              withCaps: false,
              withSymbols: false,
            }),
          languageId: this.languageContext.getLanguage().id,
        });

        user.household = household as Household;

        const userEmail = new UserEmail();
        userEmail.email = registerStudentDto.userEmail?.toLowerCase();
        userEmail.validated = false;
        user.emailPendingVerification = true;
        user.userEmail = await transactionalEntityManager.save(userEmail);

        if (registerStudentDto.userPhone) {
          const userPhone = new UserPhone();
          user.phonePendingVerification = true;
          userPhone.phoneNumber = registerStudentDto.userPhone;
          user.userPhone = await transactionalEntityManager.save(userPhone);
        }

        const cognitoResponse = await this.registerInCognito(
          organization,
          user,
          registerStudentDto.password,
        );

        this.eventsService.emit('user.cognito-created', {
          organizationId: organization.id,
          organizationSlug: organization.organizationShortName,
          cognitoId: cognitoResponse.UserSub,
          userId: user.id,
          password: registerStudentDto.password,
          email: registerStudentDto.userEmail?.toLowerCase(),
          phone_number: registerStudentDto?.userPhone,
        });

        user.cognitoId = user.cognitoUsername = cognitoResponse.UserSub;

        const data = await transactionalEntityManager.save(user);

        return data;
      },
    );
  }

  @OnEvent('user.cognito-created')
  async handleUserCognitoCreated(payload: EventUserCognitoCreatedDto) {
    await new Promise((resolve) => setTimeout(resolve, 1000));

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
        ...(payload.phone_number
          ? [
              {
                Name: 'phone_number',
                Value: '+1234567890',
              },
              {
                Name: 'phone_number_verified',
                Value: 'true',
              },
              {
                Name: 'custom:pending_phone',
                Value: payload.phone_number,
              },
            ]
          : []),
      ],
      payload?.organizationSlug,
    );

    await new Promise((resolve) => setTimeout(resolve, 1000));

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
        ...(payload.phone_number
          ? [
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
            ]
          : []),
      ],
      payload?.organizationSlug,
    );

    await new Promise((resolve) => setTimeout(resolve, 1000));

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
        ...(payload.phone_number
          ? [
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
            ]
          : []),
      ],
      payload?.organizationSlug,
    );

    await new Promise((resolve) => setTimeout(resolve, 500));

    await this.cognitoService.adminVerifyUserAttribute(
      payload.cognitoId,
      'email_verified',
      'false',
      payload?.organizationSlug,
    );

    if (payload.phone_number) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await this.cognitoService.adminVerifyUserAttribute(
        payload.cognitoId,
        'phone_number_verified',
        'false',
        payload?.organizationSlug,
      );
    }
  }
}
