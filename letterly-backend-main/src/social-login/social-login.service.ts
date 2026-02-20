import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SocialLogin } from './entities/social-login.entity';
import { plainToInstance } from 'class-transformer';
import { SocialLoginDto } from './dto/social-login.dto';
import { CreateSocialLoginDto } from './dto/create-social-login.dto';
import { CognitoService } from '../aws/services/cognito.service';
import { USER_TYPE } from '../user/constants/user-type.constant';
import { User } from '../user/entities/user.entity';
import { Organization } from '../organizations/entities/organization.entity';
import { StatusDto } from '../common/dto/status.dto';
@Injectable()
export class SocialLoginService {
  constructor(
    @InjectRepository(SocialLogin)
    private socialLoginRepository: Repository<SocialLogin>,
    private cognitoService: CognitoService,
  ) {}

  async getSocialLogin(hash: string) {
    const data = await this.socialLoginRepository.findOne({
      where: {
        hash,
      },
    });

    if (!data) {
      throw new NotFoundException('Social login not found');
    }

    return plainToInstance(SocialLoginDto, data, {
      excludeExtraneousValues: true,
    });
  }

  async createSocialLogin(socialLogin: CreateSocialLoginDto) {
    const data = await this.socialLoginRepository.save({
      ...socialLogin,
      userTypeId: USER_TYPE.STUDENT,
      isValid: true,
    });

    return plainToInstance(SocialLoginDto, data, {
      excludeExtraneousValues: true,
    });
  }

  async updateSocialLogin(hash: string, cognitoId: string): Promise<StatusDto> {
    return {
      status: true,
    };

    // const socialLogin = await this.socialLoginRepository.findOne({
    //   where: {
    //     hash,
    //     isValid: true,
    //   },
    // });

    // if (!socialLogin) {
    //   throw new NotFoundException('Social login not found');
    // }

    // const queryRunner =
    //   this.socialLoginRepository.manager.connection.createQueryRunner('master');

    // await queryRunner.connect();
    // await queryRunner.startTransaction();

    // try {
    //   await this.cognitoService.adminUpdateUserAttributes(
    //     cognitoId,
    //     [
    //       {
    //         Name: 'custom:org',
    //         Value: socialLogin.organizationSlug || 'letterly',
    //       },
    //       {
    //         Name: 'custom:user_type',
    //         Value:
    //           socialLogin.userTypeId.toString() || USER_TYPE.STUDENT.toString(),
    //       },
    //     ],
    //     socialLogin.organizationSlug,
    //   );

    //   await queryRunner.manager.update(SocialLogin, socialLogin.id, {
    //     isValid: false,
    //   });

    //   const organization = await queryRunner.manager.findOne(Organization, {
    //     where: {
    //       organizationShortName: socialLogin.organizationSlug,
    //     },
    //   });

    //   if (!organization) {
    //     throw new NotFoundException('Organization not found');
    //   }

    //   await queryRunner.manager.update(
    //     User,
    //     {
    //       cognitoId,
    //     },
    //     {
    //       userType: {
    //         id: socialLogin.userTypeId,
    //       },
    //       organization: {
    //         id: organization.id,
    //       },
    //     },
    //   );

    //   await queryRunner.commitTransaction();

    //   return {
    //     status: true,
    //   };
    // } catch (error) {
    //   await queryRunner.rollbackTransaction();
    //   throw error;
    // } finally {
    //   await queryRunner.release();
    // }
  }
}
