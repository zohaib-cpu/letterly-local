import { Module, Global } from '@nestjs/common';
import { CacheManagerService } from './cache.service';
import { CacheModule as CacheModuleNest } from '@nestjs/cache-manager';

@Global()
@Module({
  imports: [CacheModuleNest.register({ isGlobal: true })],
  providers: [CacheManagerService],
  exports: [CacheManagerService],
})
export class CacheModule {}
