import {
  AttributeType,
  SignUpCommandOutput,
} from '@aws-sdk/client-cognito-identity-provider';
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CognitoService } from '../../../../aws/services/cognito.service';
import { PageFetchWithSearchDto } from '../../../../common/dto/page-fetch-with-search.dto';
import { PageDto } from '../../../../common/dto/page.dto';
import { StatusDto } from '../../../../common/dto/status.dto';
import { City } from '../../../../common/entities/city.entity';
import { Country } from '../../../../common/entities/country.entity';
import { PostalCode } from '../../../../common/entities/postal-code.entity';
import { StateProvince } from '../../../../common/entities/state-province.entity';
import { DefaultsService } from '../../../../defaults/defaults.service';
import { DOCUMENT_ACCESS_PERMISSION } from '../../../../documents/constants/document-access-permission.constant';
import { CreateUploadDocumentDto } from '../../../../documents/dto/document/create-upload-document.dto';
import { Document } from '../../../../documents/entities/document.entity';
import { DocumentService } from '../../../../documents/services/document/document.service';
import { EMAIL_TEMPLATES } from '../../../../emails/constants/email-templates.constant';
import { EmailService } from '../../../../emails/services/email.service';
import {
  generateCognitoUsername,
  generateRandomString,
} from '../../../../helpers/string';
import { OrganizationDto } from '../../../../organizations/dto/organization/organization.dto';
import { Organization } from '../../../../organizations/entities/organization.entity';
import { ViralLoopsService } from '../../../../viral-loops/services/viral-loops.service';
import { REGISTRATION_TYPE } from '../../../constants/registration-type.entity';
import { USER_LINK_OBJECT_TYPE } from '../../../constants/user-link-object-type.constant';
import { USER_LINK_STATUS } from '../../../constants/user-link-status.constant';
import { USER_LINK_TYPE } from '../../../constants/user-link-type.constant';
import { USER_TYPE } from '../../../constants/user-type.constant';
import { FetchChildrenDto } from '../../../dto/fetch-children.dto';
import { MyChildrenDto } from '../../../dto/my-children.dto';
import { CreateStudentByParentDto } from '../../../dto/student/create-student-by-parent.dto';
import { UpdateStudentByParentDto } from '../../../dto/student/update-student-by-parent.dto';
import { UserDto } from '../../../dto/user.dto';
import { RegistrationType } from '../../../entities/registration-type.entity';
import { UserEmail } from '../../../entities/user-email.entity';
import { UserLinkObjectType } from '../../../entities/user-link-object-type.entity';
import { UserLinkStatus } from '../../../entities/user-link-status.entity';
import { UserLinkType } from '../../../entities/user-link-type.entity';
import { UserLink } from '../../../entities/user-link.entity';
import { UserPhone } from '../../../entities/user-phone.entity';
import { UserType } from '../../../entities/user-type.entity';
import { User } from '../../../entities/user.entity';
import { UserLinkService } from '../../user-link/user-link.service';
import { UserService } from '../user.service';
@Injectable()
export class ParentService {
  constructor(
    private readonly userLinkService: UserLinkService,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly cognitoService: CognitoService,
    private readonly emailService: EmailService,
    private readonly configService: ConfigService,
    @InjectRepository(UserLinkObjectType)
    private readonly userLinkObjectTypeRepository: Repository<UserLinkObjectType>,
    private readonly userService: UserService,
    private readonly documentService: DocumentService,
    private readonly viralLoopsService: ViralLoopsService,
    private readonly defaultsService: DefaultsService,
  ) {}

  async findMyChildren(
    organization: OrganizationDto,
    parentId: number,
    pageOptionsDto: FetchChildrenDto,
  ): Promise<PageDto<MyChildrenDto>> {
    const myChildren = await this.userLinkService.findMyChildren(
      organization,
      parentId,
      pageOptionsDto,
    );

    return myChildren;
  }

  async getStudent(
    organization: OrganizationDto,
    parentId: number,
    studentId: number,
  ): Promise<UserDto> {
    const guardiansId = await this.userLinkService.getGuardiansId(
      studentId,
      true,
    );

    if (!Object.values(guardiansId).includes(parentId.toString())) {
      throw new ForbiddenException('User not related to this student');
    }

    return await this.userService.findOne(
      studentId,
      organization.organizationShortName,
      false,
    );
  }

  async getPendingUsers(
    organization: OrganizationDto,
    parentId: number,
    pageOptionsDto: PageFetchWithSearchDto,
  ): Promise<any> {
    return await this.userLinkService.getPendingUsers(
      organization,
      parentId,
      pageOptionsDto,
    );
  }

  async createStudent(
    organization: OrganizationDto,
    parentId: number,
    createStudentDto: CreateStudentByParentDto,
    bioPicture?: Express.Multer.File,
  ): Promise<UserDto> {
    let cognitoId = undefined;

    try {
      return await this.userRepository.manager.transaction(
        async (transactionalEntityManager) => {
          const frontendUrl = await this.defaultsService.getFrontendUrl(
            organization.organizationShortName,
          );

          const parent = await this.userRepository.findOne({
            where: { id: parentId },
            relations: ['household', 'userEmail', 'userPhone'],
          });

          if (!parent) {
            throw new NotFoundException('Parent not found');
          }

          if (
            parent.userEmail.email.toLowerCase() ===
            createStudentDto.email.toLowerCase()
          ) {
            throw new BadRequestException(
              'Parent and student email cannot be the same',
            );
          }

          const user = new User();

          user.firstName = createStudentDto.firstName;
          user.lastName = createStudentDto.lastName;
          user.registrationCode = generateRandomString(25);
          user.userType = { id: USER_TYPE.STUDENT } as UserType;
          user.organization = { id: organization.id } as Organization;
          user.copyAddressFromParent = true;
          user.dateOfBirth = new Date(createStudentDto.dateOfBirth);
          user.bioDescription = createStudentDto.bioDescription;

          const { referralCode } =
            await this.viralLoopsService.getCampaignParticipant(
              parent.userEmail.email,
              parent.firstName,
              parent.lastName,
            );

          user.viralLoopsPurchaser = false;
          user.viralLoopsInvited =
            await this.viralLoopsService.isViralLoopsPurchaser(
              parent.userEmail.email,
            );
          user.viralLoopsReferralCode = referralCode;
          user.viralLoopsReferrer = parent.userEmail.email;

          // Try for student email
          await this.viralLoopsService.addSuccessfulReferral(
            createStudentDto.email?.toLowerCase(),
          );

          // Try for parent email
          await this.viralLoopsService.addSuccessfulReferral(
            parent.userEmail.email,
          );

          parent.address1 && (user.address1 = parent.address1);
          parent.address2 && (user.address2 = parent.address2);
          parent.country?.id &&
            (user.country = { id: parent.country.id } as Country);
          parent.city?.id && (user.city = { id: parent.city.id } as City);
          parent.stateProvince?.id &&
            (user.stateProvince = {
              id: parent.stateProvince.id,
            } as StateProvince);
          parent.postalCode?.id &&
            (user.postalCode = { id: parent.postalCode.id } as PostalCode);

          parent.billingAddress1 &&
            (user.billingAddress1 = parent.billingAddress1);
          parent.billingAddress2 &&
            (user.billingAddress2 = parent.billingAddress2);
          parent.billingCountry?.id &&
            (user.billingCountry = { id: parent.billingCountry.id } as Country);
          parent.billingCity?.id &&
            (user.billingCity = { id: parent.billingCity.id } as City);
          parent.billingStateProvince?.id &&
            (user.billingStateProvince = {
              id: parent.billingStateProvince.id,
            } as StateProvince);
          parent.billingPostalCode?.id &&
            (user.billingPostalCode = {
              id: parent.billingPostalCode.id,
            } as PostalCode);

          user.sameAsBillingAddress = true;
          user.parentGuardianEmail = parent.userEmail.email;
          user.household = parent.household;

          user.active = false;

          if (createStudentDto.middleName) {
            user.middleName = createStudentDto.middleName;
          }

          if (createStudentDto.suffix) {
            user.suffix = createStudentDto.suffix;
          }

          user.userLinkStatus = {
            id: USER_LINK_STATUS.INVITED,
          } as UserLinkStatus;

          user.registrationType = {
            id: REGISTRATION_TYPE.STUDENT_ONBOARDING_BY_PARENT,
          } as RegistrationType;

          const userEmail = new UserEmail();
          userEmail.email = createStudentDto.email;
          user.userEmail = await transactionalEntityManager.save(userEmail);

          if (createStudentDto.phone) {
            const userPhone = new UserPhone();
            userPhone.phoneNumber = createStudentDto.phone;
            user.userPhone = await transactionalEntityManager.save(userPhone);
          }

          const cognitoResponse = await this.registerStudentInCognito(
            organization,
            user,
            createStudentDto.password,
          );

          user.cognitoId =
            user.cognitoUsername =
            cognitoId =
              cognitoResponse.UserSub;

          const data = await transactionalEntityManager.save(user);

          const userLinkObjectType =
            await this.userLinkObjectTypeRepository.findOne({
              where: {
                code: USER_LINK_OBJECT_TYPE.USER,
              },
            });

          const userLink = new UserLink();
          const userLinkHash = generateRandomString(10);
          userLink.from = { id: data.id } as User;
          userLink.toId = parent.id;
          userLink.hash = userLinkHash;
          userLink.userLinkType = {
            id:
              createStudentDto.relationship || USER_LINK_TYPE.STUDENT_GUARDIAN,
          } as UserLinkType;
          userLink.userLinkObjectType = userLinkObjectType;
          userLink.userLinkStatus = {
            id: USER_LINK_STATUS.INVITED,
          } as UserLinkStatus;
          await transactionalEntityManager.save(userLink);

          if (bioPicture) {
            const avatar = await this.documentService.uploadInternalFile(
              organization,
              bioPicture,
              {
                published: true,
                title: `User ${user.id} avatar`,
              } as CreateUploadDocumentDto,
              DOCUMENT_ACCESS_PERMISSION.PUBLIC,
              null,
              null,
              null,
              null,
              USER_TYPE.STUDENT,
            );

            await transactionalEntityManager.update(User, user.id, {
              bioPicture: { id: avatar.id } as Document,
            });
          }

          // Send email to student that has been invited
          await this.emailService.sendStudentInvitationEmail(
            organization,
            EMAIL_TEMPLATES.STUDENT_INVITATION,
            user.userEmail.email,
            {
              studentFirstName: user.firstName,
              guardianName: parent.firstName,
              portalUrl:
                frontendUrl +
                (organization.organizationShortName || 'letterly') +
                '/login?hash=' +
                userLinkHash,
              studentPassword: createStudentDto.password,
            },
          );

          return data;
        },
      );
    } catch (error) {
      if (cognitoId) {
        console.log('Deleting cognito user', cognitoId);
        await this.cognitoService.adminDeleteUser(cognitoId);
      }

      throw error;
    }
  }

  async updateStudent(
    organization: OrganizationDto,
    parentId: number,
    studentId: number,
    updateStudentDto: UpdateStudentByParentDto,
    bioPicture?: Express.Multer.File,
  ): Promise<UserDto> {
    const parentCanUpdate = await this.userLinkService.canParentAccessStudent(
      parentId,
      studentId,
    );

    if (!parentCanUpdate) {
      throw new ForbiddenException('Parent cannot update this student');
    }

    const user = await this.userRepository.findOne({
      where: { id: studentId },
    });

    if (!user) {
      throw new NotFoundException('Student not found');
    }

    if (updateStudentDto.password) {
      throw new BadRequestException(
        'Password cannot be updated. Use reset password instead.',
      );
    }

    if (updateStudentDto.relationship) {
      throw new BadRequestException('Relationship field cannot be updated.');
    }

    if (updateStudentDto.firstName) {
      user.firstName = updateStudentDto.firstName;
    }

    if (updateStudentDto.middleName) {
      user.middleName = updateStudentDto.middleName;
    }

    if (updateStudentDto.lastName) {
      user.lastName = updateStudentDto.lastName;
    }

    if (updateStudentDto.suffix) {
      user.suffix = updateStudentDto.suffix;
    }

    if (updateStudentDto.dateOfBirth) {
      user.dateOfBirth = new Date(updateStudentDto.dateOfBirth);
    }

    if (updateStudentDto.bioDescription) {
      user.bioDescription = updateStudentDto.bioDescription;
    }

    const queryRunner =
      this.userRepository.manager.connection.createQueryRunner('master');

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      if (bioPicture) {
        if (user.bioPicture) {
          await this.documentService.removeDocument(
            user.bioPicture.id,
            queryRunner,
          );
        }

        const avatar = await this.documentService.uploadInternalFile(
          organization,
          bioPicture,
          {
            published: true,
            title: `User ${user.id} avatar`,
          } as CreateUploadDocumentDto,
          DOCUMENT_ACCESS_PERMISSION.PUBLIC,
          null,
          null,
          null,
          queryRunner,
          USER_TYPE.STUDENT,
        );

        user.bioPicture = { id: avatar.id } as Document;
      }

      if (updateStudentDto.email) {
        user.userEmail.email = updateStudentDto.email;
        user.userEmail.validated = false;
        user.emailPendingVerification = true;

        await this.cognitoService.adminUpdateUserAttributes(
          user.cognitoId,
          [
            {
              Name: 'email',
              Value: updateStudentDto.email?.toLowerCase(),
            },
            {
              Name: 'email_verified',
              Value: 'false',
            },
            {
              Name: 'custom:pending_email',
              Value: updateStudentDto.email?.toLowerCase(),
            },
          ],
          organization?.organizationShortName,
        );
      }

      if (updateStudentDto.phone) {
        user.userPhone.phoneNumber = updateStudentDto.phone;
        user.userPhone.validated = false;

        user.phonePendingVerification = true;

        await this.cognitoService.adminUpdateUserAttributes(
          user.cognitoId,
          [
            {
              Name: 'phone_number',
              Value: updateStudentDto.phone,
            },
            {
              Name: 'phone_number_verified',
              Value: 'false',
            },
            {
              Name: 'custom:pending_phone',
              Value: updateStudentDto.phone,
            },
          ],
          organization?.organizationShortName,
        );
      }

      await queryRunner.commitTransaction();

      return await this.userRepository.save(user);
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async resendInvitation(
    organization: OrganizationDto,
    parentId: number,
    studentId: number,
  ): Promise<StatusDto> {
    const student = await this.userRepository.findOne({
      where: { id: studentId },
      relations: ['userEmail'],
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    const parent = await this.userRepository.findOne({
      where: { id: parentId },
      relations: ['userEmail'],
    });

    if (!parent) {
      throw new NotFoundException('Parent not found');
    }

    const frontendUrl = await this.defaultsService.getFrontendUrl(
      organization.organizationShortName,
    );

    const relation =
      await this.userLinkService.findRelationBetweenParentAndStudent(
        parentId,
        studentId,
      );

    if (!relation) {
      throw new NotFoundException('Relation not found');
    }

    await this.emailService.sendStudentInvitationEmail(
      organization,
      EMAIL_TEMPLATES.STUDENT_INVITATION,
      student.userEmail.email,
      {
        studentFirstName: student.firstName,
        guardianName: parent.firstName,
        portalUrl:
          frontendUrl +
          (organization.organizationShortName || 'letterly') +
          '/login?hash=' +
          relation.hash,
      },
    );

    return { status: true };
  }

  async registerStudentInCognito(
    organization: OrganizationDto,
    user: User,
    password: string,
  ): Promise<SignUpCommandOutput> {
    const nickname = generateCognitoUsername(user.firstName, user.lastName);

    const data: AttributeType[] = [
      {
        Name: 'email',
        Value: user.userEmail.email?.toLowerCase(),
      },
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

    // Register in cognito
    return await this.cognitoService.registerUser(
      user.userEmail.email,
      password,
      organization.organizationShortName,
      data,
    );
  }
}
