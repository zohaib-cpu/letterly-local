import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { OrganizationsModule } from '../organizations/organization.module';
import { LanguagesModule } from '../languages/languages.module';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { CognitoService } from '../aws/services/cognito.service';
import { UserModule } from '../user/user.module';
import { JwtStrategy } from './strategies/jwt.strategy';
import { AwsModule } from '../aws/aws.module';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    UserModule,
    AwsModule,
    OrganizationsModule,
    LanguagesModule,
    ConfigModule,
  ],
  providers: [AuthService, CognitoService, JwtStrategy],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
