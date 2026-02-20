import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { UserDto } from '../dto/user.dto';

@Injectable()
export class UserCreatedListener {
  constructor() {}

  @OnEvent('user.created')
  async handleUserCreated(user: UserDto) {}
}
