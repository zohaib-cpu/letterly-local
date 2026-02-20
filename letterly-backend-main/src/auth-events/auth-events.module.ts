import { Module } from '@nestjs/common';
import { AuthEventsService } from './auth-events.service';
import { AuthEventsController } from './auth-events.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthEvent } from './entities/auth-event.entity';
import { UserModule } from '../user/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([AuthEvent]), UserModule],
  providers: [AuthEventsService],
  controllers: [AuthEventsController],
  exports: [AuthEventsService],
})
export class AuthEventsModule {}
