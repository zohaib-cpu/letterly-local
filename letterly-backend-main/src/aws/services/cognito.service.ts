import {
  CognitoIdentityProviderClient,
  AttributeType,
  ChangePasswordCommand,
  VerifyUserAttributeCommand,
  UpdateUserAttributesCommand,
  GetUserCommand,
  GetUserCommandOutput,
  AdminUpdateUserAttributesCommand,
  ForgotPasswordCommand,
  ForgotPasswordCommandOutput,
  ConfirmForgotPasswordCommand,
  SignUpCommand,
  SignUpCommandOutput,
  AdminGetUserCommand,
  AdminGetUserCommandOutput,
  ConfirmSignUpCommand,
  AdminDeleteUserCommand,
  AdminCreateUserCommand,
  AdminCreateUserCommandOutput,
  ResendConfirmationCodeCommand,
  AdminInitiateAuthCommand,
  AdminInitiateAuthCommandOutput,
  AdminResetUserPasswordCommand,
  AdminResetUserPasswordCommandOutput,
  AdminEnableUserCommand,
  AdminDisableUserCommand,
  AdminSetUserPasswordCommand,
  AdminSetUserPasswordCommandOutput,
  AdminUserGlobalSignOutCommand,
  AdminUserGlobalSignOutCommandOutput,
  AdminLinkProviderForUserCommandOutput,
  AdminLinkProviderForUserCommand,
  AdminDisableProviderForUserCommand,
  ListUsersCommand,
} from '@aws-sdk/client-cognito-identity-provider';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { generateCognitoPassword } from '../../helpers/string';
import { CacheManagerService } from '../../cache/cache.service';

@Injectable()
export class CognitoService {
  private cognitoClient: CognitoIdentityProviderClient;
  private readonly logger = new Logger('CognitoServiceAWS');

  constructor(
    private configService: ConfigService,
    private readonly cacheManager: CacheManagerService,
  ) {
    // AWS SDK requires a region; default to us-east-1 for local dev when AWS_REGION is not set
    const region =
      this.configService.get<string>('AWS_REGION') ||
      process.env.AWS_REGION ||
      'us-east-1';
    this.cognitoClient = new CognitoIdentityProviderClient({ region });
  }

  async registerUser(
    username: string,
    password: string,
    organizationSlug: string = null,
    customFields?: AttributeType[],
  ): Promise<SignUpCommandOutput> {
    const command = new SignUpCommand({
      ClientId: this.configService.get<string>('AWS_COGNITO_CLIENT_ID'),
      Username: username,
      Password: password,
      ClientMetadata: {
        organization: organizationSlug || 'letterly',
      },
      ...(customFields && { UserAttributes: customFields }),
    });

    return await this.cognitoClient.send(command);
  }

  async signUpByAdmin(
    email: string,
    organizationSlug: string = null,
    customFields?: AttributeType[],
  ): Promise<AdminCreateUserCommandOutput> {
    const command = new AdminCreateUserCommand({
      UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
      Username: email,
      UserAttributes: customFields,
      TemporaryPassword: generateCognitoPassword(),
      DesiredDeliveryMediums: ['EMAIL'],
      ClientMetadata: {
        organization: organizationSlug || 'letterly',
      },
    });

    return await this.cognitoClient.send(command);
  }

  async confirmSignUp(username: string, code: string): Promise<void> {
    const command = new ConfirmSignUpCommand({
      ClientId: this.configService.get<string>('AWS_COGNITO_CLIENT_ID'),
      Username: username,
      ConfirmationCode: code,
    });

    await this.cognitoClient.send(command);
  }

  async getUserInfoByAdmin(
    username: string,
  ): Promise<AdminGetUserCommandOutput | false> {
    try {
      const command = new AdminGetUserCommand({
        UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
        Username: username,
      });

      return await this.cognitoClient.send(command);
    } catch (error) {
      if (error.name === 'UserNotFoundException') {
        return false;
      }
      // When AWS credentials are not configured (e.g. local dev), treat as "user not found"
      // so onboarding duplicate check does not 500; signup will still fail later with a clear 400
      if (
        error.name === 'CredentialsProviderError' ||
        error.message?.includes?.('Could not load credentials')
      ) {
        this.logger.warn(
          'AWS credentials not configured; treating as user not found for duplicate check',
        );
        return false;
      }

      throw error;
    }
  }

  async getUserInfo(
    accessToken: string,
    cache: boolean = true,
  ): Promise<GetUserCommandOutput> {
    const cacheKey = `user_info_${accessToken}`;

    // Try to get the data from cache
    const cachedData = (await this.cacheManager.get(
      cacheKey,
      cache,
    )) as GetUserCommandOutput;

    if (cachedData && cache) {
      return cachedData;
    }

    // If not in cache, fetch from Cognito
    const command = new GetUserCommand({
      AccessToken: accessToken,
    });

    const userData = await this.cognitoClient.send(command);

    // Store the result in cache
    await this.cacheManager.set(cacheKey, userData, 300000, cache);

    return userData;
  }

  async updateUserAttributes(
    accessToken: string,
    attributes: AttributeType[],
    organizationSlug: string = null,
  ): Promise<void> {
    const command = new UpdateUserAttributesCommand({
      AccessToken: accessToken,
      UserAttributes: attributes,
      ClientMetadata: {
        organization: organizationSlug || 'letterly',
      },
    });

    await this.cognitoClient.send(command);
  }

  async adminUpdateUserAttributes(
    username: string,
    attributes: AttributeType[],
    organizationSlug: string = null,
    isLostPassword: boolean = false,
  ): Promise<void> {
    const command = new AdminUpdateUserAttributesCommand({
      UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
      Username: username,
      UserAttributes: attributes,
      ClientMetadata: {
        organization: organizationSlug || 'letterly',
        isLostPassword: isLostPassword.toString(),
      },
    });

    await this.cognitoClient.send(command);
  }

  async resetPassword(
    username: string,
    organizationSlug: string = null,
  ): Promise<ForgotPasswordCommandOutput> {
    const command = new ForgotPasswordCommand({
      ClientId: this.configService.get<string>('AWS_COGNITO_CLIENT_ID'),
      Username: username,
      ClientMetadata: {
        organization: organizationSlug || 'letterly',
      },
    });

    return await this.cognitoClient.send(command);
  }

  async adminResetPassword(
    username: string,
    organizationSlug: string = null,
  ): Promise<AdminResetUserPasswordCommandOutput> {
    const command = new AdminResetUserPasswordCommand({
      UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
      Username: username,
      ClientMetadata: {
        organization: organizationSlug || 'letterly',
      },
    });

    return await this.cognitoClient.send(command);
  }

  async adminChangePassword(
    username: string,
    password: string,
  ): Promise<AdminSetUserPasswordCommandOutput> {
    const command = new AdminSetUserPasswordCommand({
      UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
      Username: username,
      Password: password,
      Permanent: true,
    });

    return await this.cognitoClient.send(command);
  }

  async resendConfirmationCode(
    username: string,
    deliveryMedium: 'EMAIL' | 'SMS' = 'EMAIL',
    organizationSlug: string = null,
    isLostPassword: boolean = false,
  ): Promise<void> {
    const command = new ResendConfirmationCodeCommand({
      ClientId: this.configService.get<string>('AWS_COGNITO_CLIENT_ID'),
      Username: username,
      ...(deliveryMedium && { DeliveryMediums: [deliveryMedium] }),
      ClientMetadata: {
        organization: organizationSlug || 'letterly',
        isLostPassword: isLostPassword.toString(),
      },
    });

    await this.cognitoClient.send(command);
  }

  async confirmResetPassword(
    username: string,
    password: string,
    code: string,
  ): Promise<void> {
    const command = new ConfirmForgotPasswordCommand({
      ClientId: this.configService.get<string>('AWS_COGNITO_CLIENT_ID'),
      Username: username,
      ConfirmationCode: code,
      Password: password,
    });

    await this.cognitoClient.send(command);
  }

  async changePassword(
    accessToken: string,
    oldPassword: string,
    newPassword: string,
  ): Promise<void> {
    const command = new ChangePasswordCommand({
      AccessToken: accessToken,
      PreviousPassword: oldPassword,
      ProposedPassword: newPassword,
    });

    await this.cognitoClient.send(command);
  }

  async adminDeleteUser(username: string): Promise<void> {
    try {
      const command = new AdminDeleteUserCommand({
        UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
        Username: username,
      });

      await this.cognitoClient.send(command);
    } catch (err) {
      this.logger.error('-- adminDeleteUser error --');
      this.logger.error(err);
    }
  }

  async verifyUserAttribute(
    accessToken: string,
    attributeName: string,
    code: string,
  ): Promise<void> {
    const command = new VerifyUserAttributeCommand({
      AccessToken: accessToken,
      AttributeName: attributeName,
      Code: code,
    });
    await this.cognitoClient.send(command);
  }

  async adminVerifyUserAttribute(
    username: string,
    attributeName: string,
    value: string = 'true',
    organizationSlug: string = null,
    isLostPassword: boolean = false,
  ): Promise<void> {
    const command = new AdminUpdateUserAttributesCommand({
      UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
      Username: username,
      UserAttributes: [
        {
          Name: attributeName,
          Value: value,
        },
      ],
      ClientMetadata: {
        organization: organizationSlug || 'letterly',
        isLostPassword: isLostPassword.toString(),
      },
    });

    await this.cognitoClient.send(command);
  }

  async setUserEnabled(username: string, enabled: boolean): Promise<void> {
    const command = enabled
      ? new AdminEnableUserCommand({
          UserPoolId: this.configService.get<string>(
            'AWS_COGNITO_USER_POOL_ID',
          ),
          Username: username,
        })
      : new AdminDisableUserCommand({
          UserPoolId: this.configService.get<string>(
            'AWS_COGNITO_USER_POOL_ID',
          ),
          Username: username,
        });

    await this.cognitoClient.send(command);
  }

  async adminLinkProviderForUser(
    userId: string,
    googleSubject: string,
  ): Promise<AdminLinkProviderForUserCommandOutput> {
    const getUserAttributes = (await this.getUserInfoByAdmin(userId)) as any;

    getUserAttributes.UserAttributes = getUserAttributes.UserAttributes.filter(
      (attr) => attr.Name !== 'sub',
    );

    const command = new AdminLinkProviderForUserCommand({
      UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
      DestinationUser: {
        ProviderName: 'Cognito',
        ProviderAttributeValue: userId,
      },
      SourceUser: {
        ProviderName: 'Google',
        ProviderAttributeName: 'Cognito_Subject',
        ProviderAttributeValue: googleSubject, // Google user ID
      },
    });

    await this.adminUpdateUserAttributes(userId, [
      {
        Name: 'custom:email-overwrite',
        Value: getUserAttributes.UserAttributes.find(
          (attr) => attr.Name === 'email',
        ).Value,
      },
      {
        Name: 'custom:org-overwrite',
        Value: getUserAttributes.UserAttributes.find(
          (attr) => attr.Name === 'custom:org',
        ).Value,
      },
      {
        Name: 'custom:user_type-overwrite',
        Value: getUserAttributes.UserAttributes.find(
          (attr) => attr.Name === 'custom:user_type',
        ).Value,
      },
    ]);

    return await this.cognitoClient.send(command);
  }

  async adminDisableProviderForUser(
    googleUserId: string,
    providerName: string = 'Google',
  ) {
    const command = new AdminDisableProviderForUserCommand({
      UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
      User: {
        ProviderName: providerName,
        ProviderAttributeName: 'Cognito_Subject',
        ProviderAttributeValue: googleUserId,
      },
    });

    const cmd = await this.cognitoClient.send(command);

    // Try to do it
    try {
      const command = new AdminDeleteUserCommand({
        Username: 'Google_' + googleUserId,
        UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
      });

      await this.cognitoClient.send(command);
    } catch (error) {
      this.logger.error('-- adminDisableProviderForUser error --');
      this.logger.error(error);
    }

    return cmd;
  }

  async loginUser(
    username: string,
    password: string,
  ): Promise<AdminInitiateAuthCommandOutput> {
    const command = new AdminInitiateAuthCommand({
      UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
      ClientId: this.configService.get<string>('AWS_COGNITO_CLIENT_ID'),
      AuthFlow: 'ADMIN_USER_PASSWORD_AUTH',
      AuthParameters: {
        USERNAME: username,
        PASSWORD: password,
      },
    });

    return await this.cognitoClient.send(command);
  }

  async adminUserGlobalSignOut(
    username: string,
  ): Promise<AdminUserGlobalSignOutCommandOutput> {
    const command = new AdminUserGlobalSignOutCommand({
      UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
      Username: username,
    });

    return await this.cognitoClient.send(command);
  }

  findAttributeValue(
    attributes: AttributeType[],
    name: string,
  ): string | undefined {
    const attribute = attributes.find((attr) => attr.Name === name);

    return attribute ? attribute.Value : undefined;
  }

  async listUsers(params: any) {
    const data = {
      ...params,
      ...{
        UserPoolId: this.configService.get<string>('AWS_COGNITO_USER_POOL_ID'),
      },
    };

    const command = new ListUsersCommand(data);
    return await this.cognitoClient.send(command);
  }
}
