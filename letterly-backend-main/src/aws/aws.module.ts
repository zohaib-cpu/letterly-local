import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AwsS3Service } from './services/s3.service';
import { CognitoService } from './services/cognito.service';
import { HttpModule } from '@nestjs/axios';
import { CacheModule } from '../cache/cache.module';

@Global()
@Module({
  imports: [ConfigModule, HttpModule, CacheModule],
  providers: [AwsS3Service, CognitoService],
  exports: [AwsS3Service, CognitoService],
})
export class AwsModule {}
