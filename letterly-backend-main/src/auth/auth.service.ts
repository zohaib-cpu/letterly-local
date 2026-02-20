import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CognitoService } from '../aws/services/cognito.service';
import { UserService } from '../user/services/user/user.service';
import { OrganizationDto } from '../organizations/dto/organization/organization.dto';
import { UserDto } from '../user/dto/user.dto';
import { CreateIncognitoUserDto } from '../user/dto/create-incognito-user.dto';
import { CognitoCustomAuth } from './dto/cognito-custom-auth.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { generateRandomString } from '../helpers/string';
@Injectable()
export class AuthService {
  constructor(
    private cognitoService: CognitoService,
    private userService: UserService,
    private eventEmitter: EventEmitter2,
  ) {}

  async loginUsernamePassword(
    username: string,
    password: string,
    organization: OrganizationDto,
  ): Promise<CognitoCustomAuth & { AccessToken: string }> {
    const uid = generateRandomString(10);

    this.eventEmitter.emit('auth.event', {
      event: 'login-by-password',
      organization: organization.organizationShortName,
      user: username,
      data: {
        uid,
        step: 1,
        status: 'pending',
        message: 'Trying to login with username/password',
      },
    });

    try {
      // Login with Cognito
      const cognitoResponse = await this.cognitoService.loginUser(
        username,
        password,
      );

      if (!cognitoResponse.AuthenticationResult?.AccessToken) {
        throw new UnauthorizedException('Invalid credentials');
      }

      // Get user info from access token
      const userInfo = await this.cognitoService.getUserInfo(
        cognitoResponse.AuthenticationResult.AccessToken,
      );

      this.eventEmitter.emit('auth.event', {
        event: 'login-by-password',
        organization: organization.organizationShortName,
        user: username,
        data: {
          uid,
          step: 2,
          status: 'success',
          message: 'Successfully authenticated with Cognito',
        },
      });

      // Extract user attributes using the same pattern as JWT strategy
      const userId = this.cognitoService.findAttributeValue(
        userInfo.UserAttributes,
        'sub',
      );
      const userEmail = this.cognitoService.findAttributeValue(
        userInfo.UserAttributes,
        'email',
      );

      return {
        id: userId || userInfo.Username,
        username: userInfo.Username,
        email: userEmail || username,
        organization: organization.organizationShortName,
        AccessToken: cognitoResponse.AuthenticationResult.AccessToken,
      };
    } catch (error) {
      this.eventEmitter.emit('auth.event', {
        event: 'login-by-password',
        organization: organization.organizationShortName,
        user: username,
        data: {
          uid,
          step: 2,
          status: 'failed',
          message: `Authentication failed: ${error.message}`,
        },
      });
      throw new UnauthorizedException('Invalid credentials');
    }
  }

  async loginGlobalToken(
    code: string,
    organization: OrganizationDto,
  ): Promise<CognitoCustomAuth> {
    const uid = generateRandomString(10);

    this.eventEmitter.emit('auth.event', {
      event: 'login-by-code',
      organization: organization.organizationShortName,
      user: 'anonymous',
      data: {
        uid,
        step: 1,
        status: 'pending',
        message: 'Trying to login with code',
        code,
      },
    });

    const user = await this.userService.findOneByGlobalCode(
      code,
      organization.id,
    );

    if (!user) {
      this.eventEmitter.emit('auth.event', {
        event: 'login-by-code',
        organization: organization.organizationShortName,
        user: 'anonymous',
        data: {
          uid,
          step: 2,
          status: 'failed',
          message: 'User not found',
          code,
        },
      });
      throw new UnauthorizedException();
    }

    this.eventEmitter.emit('auth.event', {
      event: 'login-by-code',
      organization: organization.organizationShortName,
      user: user.cognitoUsername,
      data: {
        uid,
        step: 3,
        status: 'success',
        message: `User found ${user.userEmail.email}, frontend trying to login`,
        code,
      },
    });

    return {
      id: user.cognitoId,
      username: user.cognitoUsername,
      email: user.userEmail.email,
      organization: organization.organizationShortName,
    };
  }

  async findOneOrCreate(
    id: string,
    organization: string | number,
    createUserDto: CreateIncognitoUserDto,
  ): Promise<UserDto | undefined> {
    return await this.userService.findOneOrCreate(
      id,
      organization,
      createUserDto,
    );
  }

  async updateUserEmail(cognitoUserId: string, email: string): Promise<void> {
    try {
      await this.cognitoService.adminUpdateUserAttributes(cognitoUserId, [
        {
          Name: 'email',
          Value: email,
        },
        {
          Name: 'custom:email-overwrite',
          Value: '',
        },
      ]);
    } catch (error) {
      console.error('[COGNITO]: Error updating user email', error);
    }
  }

  async updateUserType(cognitoUserId: string, userType: string): Promise<void> {
    try {
      await this.cognitoService.adminUpdateUserAttributes(cognitoUserId, [
        {
          Name: 'custom:user_type',
          Value: userType,
        },
        {
          Name: 'custom:user_type-overwrite',
          Value: '',
        },
      ]);
    } catch (error) {
      console.error('[COGNITO]: Error updating user type', error);
    }
  }

  async updateUserOrg(cognitoUserId: string, org: string): Promise<void> {
    try {
      await this.cognitoService.adminUpdateUserAttributes(cognitoUserId, [
        {
          Name: 'custom:org',
          Value: org,
        },
        {
          Name: 'custom:org-overwrite',
          Value: '',
        },
      ]);
    } catch (error) {
      console.error('[COGNITO]: Error updating user org', error);
    }
  }
}
