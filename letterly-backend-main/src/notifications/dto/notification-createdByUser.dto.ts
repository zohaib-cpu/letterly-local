import { Exclude, Type } from 'class-transformer';
import { UserDto } from '../../user/dto/user.dto';
import { Expose } from 'class-transformer';
import { UserTypeDto } from '../../user/dto/user-type.dto';

export class NotificationCreatedByUserDto extends UserDto {
  @Exclude()
  id: number;

  @Expose()
  @Type(() => UserTypeDto)
  userType: UserTypeDto;
}
