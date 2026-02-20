import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { passportJwtSecret } from 'jwks-rsa';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { CognitoService } from '../../aws/services/cognito.service';
import { UserReq } from '../types/user-req.type';
import { ContextIdFactory, ModuleRef } from '@nestjs/core';
import { AuthService } from '../auth.service';
import { USER_TYPE } from '../../user/constants/user-type.constant';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  private readonly logger = new Logger(JwtStrategy.name);

  constructor(
    private moduleRef: ModuleRef,
    private readonly configService: ConfigService,
  ) {
    super(JwtStrategy.getStrategyOptions(configService));
    this.logger.log('JWT strategy loaded correctly');
  }

  private static getStrategyOptions(configService: ConfigService) {
    const issuer = `https://cognito-idp.${configService.get('AWS_REGION')}.amazonaws.com/${configService.get('AWS_COGNITO_USER_POOL_ID')}`;
    return {
      secretOrKeyProvider: passportJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        jwksUri: `${issuer}/.well-known/jwks.json`,
      }),
      passReqToCallback: true,
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // audience: configService.get<string>('AWS_COGNITO_CLIENT_ID'),
      issuer,
      algorithms: ['RS256'],
    };
  }

  public async validate(request: Request, payload: any): Promise<UserReq> {
    const contextId = ContextIdFactory.getByRequest(request);

    const authService = await this.moduleRef.resolve(AuthService, contextId);
    const cognitoService = await this.moduleRef.resolve(
      CognitoService,
      contextId,
    );

    const accessToken = JwtStrategy.extractTokenFromHeader(request);
    const cognitoUser = await cognitoService.getUserInfo(accessToken);
    const extractedUserInfo = this.extractUserInfo(cognitoUser, cognitoService);

    const user = await authService.findOneOrCreate(
      payload.sub,
      payload.organization || request.params.organization,
      extractedUserInfo,
    );

    if (!user) {
      throw new UnauthorizedException();
    }

    // Password expired check
    if (user.isPasswordExpired) {
      const expirationAllowedPaths = [
        '/:organization/users/profile',
        '/:organization/users/change-password',
        '/:organization/users/reset-password',
        '/:organization/users/confirm-reset-password',
        '/users/global/profile',
        '/users/global/change-password',
        '/users/global/reset-password',
      ];

      if (!expirationAllowedPaths.includes(request.route.path.toLowerCase())) {
        throw new UnauthorizedException('Password expired');
      }
    }

    if (extractedUserInfo.emailOverwrite) {
      await authService.updateUserEmail(
        payload.sub,
        extractedUserInfo.emailOverwrite,
      );
    }

    if (extractedUserInfo.orgOverwrite) {
      await authService.updateUserOrg(
        payload.sub,
        extractedUserInfo.orgOverwrite,
      );
    }

    if (extractedUserInfo.userTypeOverwrite) {
      await authService.updateUserType(
        payload.sub,
        extractedUserInfo.userTypeOverwrite,
      );
    }

    // TODO: Pass user roles when ready but for now filter to only admin roles
    return JwtStrategy.createUserReq(
      user,
      payload,
      accessToken,
      request.params.organization,
    );
  }

  private extractUserInfo(cognitoUser: any, cognitoService: CognitoService) {
    return {
      cognitoUsername: cognitoUser.Username,
      emailOverwrite: cognitoService.findAttributeValue(
        cognitoUser.UserAttributes,
        'custom:email-overwrite',
      ),
      orgOverwrite: cognitoService.findAttributeValue(
        cognitoUser.UserAttributes,
        'custom:org-overwrite',
      ),
      userTypeOverwrite: cognitoService.findAttributeValue(
        cognitoUser.UserAttributes,
        'custom:user_type-overwrite',
      ),
      cognitoId: cognitoService.findAttributeValue(
        cognitoUser.UserAttributes,
        'sub',
      ),
      firstName: cognitoService.findAttributeValue(
        cognitoUser.UserAttributes,
        'given_name',
      ),
      lastName: cognitoService.findAttributeValue(
        cognitoUser.UserAttributes,
        'family_name',
      ),
      userEmail: cognitoService.findAttributeValue(
        cognitoUser.UserAttributes,
        'email',
      ),
      userTypeId: Number(
        cognitoService.findAttributeValue(
          cognitoUser.UserAttributes,
          'custom:user_type',
        ) ||
          cognitoService.findAttributeValue(
            cognitoUser.UserAttributes,
            'custom:type',
          ) ||
          USER_TYPE.STUDENT,
      ),
      googleUserId: this.getIdentityFromSSO(
        cognitoService.findAttributeValue(
          cognitoUser.UserAttributes,
          'identities',
        ),
        'Google',
      ),
    };
  }

  private getIdentityFromSSO(
    identities = null,
    providerName: string = 'Google',
  ) {
    if (identities) {
      const identitiesData = JSON.parse(identities);
      const isData = identitiesData.find(
        (identity) =>
          identity.providerName.toLowerCase() === providerName.toLowerCase(),
      );

      if (isData) {
        return isData.userId;
      }
    }

    return undefined;
  }

  private static createUserReq(
    user: any,
    payload: any,
    accessToken: string,
    organization: string,
  ): UserReq {
    return {
      id: user.id,
      sub: payload.sub,
      cognitoId: user.cognitoId,
      cognitoUsername: user.cognitoUsername,
      fullUserName: user.fullUserName,
      email: user.userEmail.email,
      phone: user.userPhone?.phoneNumber,
      accessToken,
      userType: user.userType.id,
      organization: organization || undefined,
      sso:
        user.cognitoUsername.startsWith('Google_') ||
        user.cognitoUsername.startsWith('Facebook_') ||
        user.cognitoUsername.startsWith('Apple_'),
      isPasswordExpired: user.isPasswordExpired,
    };
  }

  private static extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
