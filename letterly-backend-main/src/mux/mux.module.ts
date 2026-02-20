import { forwardRef, Module } from '@nestjs/common';
import { MuxService } from './mux.service';
import { ConfigModule } from '@nestjs/config';
import { OrganizationsModule } from '../organizations/organization.module';
import { CacheModule } from '../cache/cache.module';
@Module({
  imports: [ConfigModule, forwardRef(() => OrganizationsModule), CacheModule],
  providers: [MuxService],
  exports: [MuxService],
})
export class MuxModule {}
