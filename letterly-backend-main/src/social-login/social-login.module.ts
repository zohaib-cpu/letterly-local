import { Module } from '@nestjs/common';
import { SocialLoginService } from './social-login.service';
import { SocialLoginController } from './social-login.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SocialLogin } from './entities/social-login.entity';
import { AwsModule } from '../aws/aws.module';

@Module({
  imports: [TypeOrmModule.forFeature([SocialLogin]), AwsModule],
  providers: [SocialLoginService],
  controllers: [SocialLoginController],
})
export class SocialLoginModule {}
