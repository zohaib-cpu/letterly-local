import { Module } from '@nestjs/common';
import { DefaultsService } from './defaults.service';

@Module({
  providers: [DefaultsService],
  exports: [DefaultsService],
})
export class DefaultsModule {}
