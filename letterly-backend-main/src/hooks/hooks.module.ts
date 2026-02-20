import { Module } from '@nestjs/common';
import { HooksController } from './hooks.controller';
import { HooksService } from './hooks.service';
import { UserModule } from '../user/user.module';

@Module({
  imports: [UserModule],
  controllers: [HooksController],
  providers: [HooksService],
})
export class HooksModule {}
