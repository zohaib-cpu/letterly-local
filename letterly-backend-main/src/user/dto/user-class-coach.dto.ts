import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { ClassDto } from '../../classes/dto/class/classes.dto';
import { UserDto } from './user.dto';

@Expose()
export class UserClassCoachDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  @Type(() => Number)
  public id: number;

  @ApiProperty()
  @Expose()
  @Type(() => UserDto)
  user: UserDto;

  @ApiProperty()
  @Expose()
  @Type(() => ClassDto)
  class: ClassDto;

  @ApiProperty()
  @Expose()
  @Type(() => UserDto)
  coach: UserDto;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  @ApiProperty()
  deletedAt: Date;
}
