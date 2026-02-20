import { PickType } from '@nestjs/swagger';
import { UserDto } from '../../../user/dto/user.dto';

export class SspUserDto extends PickType(UserDto, [
  'id',
  'firstName',
  'lastName',
  'userEmail',
]) {}
