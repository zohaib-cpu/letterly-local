import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { UserRoleTypeDto } from './user-role-type.dto';
import { User } from '../entities/user.entity';

export class UserRoleDto {
  @Expose()
  @ApiProperty()
  public id: number;

  @Expose()
  @Type(() => UserRoleTypeDto)
  @ApiProperty({ type: () => UserRoleTypeDto })
  userRoleType: UserRoleTypeDto;

  @Expose()
  @ApiProperty({ type: () => User })
  @Type(() => User)
  user: User;

  @Expose()
  @ApiProperty()
  contextId: string;

  @Expose()
  @ApiProperty({ type: () => User })
  @Type(() => User)
  creationUser: User;
}
