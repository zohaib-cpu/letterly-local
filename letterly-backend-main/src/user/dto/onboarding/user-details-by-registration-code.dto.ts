import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { UserEmailDto } from '../user-email.dto';
import { UserPhoneDto } from '../user-phone.dto';

export class UserDetailsByRegistrationCodeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  cognitoId: string;

  @ApiProperty()
  @Type(() => UserEmailDto)
  @Expose()
  userEmail: UserEmailDto;

  @ApiProperty()
  @Type(() => UserPhoneDto)
  @Expose()
  userPhone: UserPhoneDto;

  @ApiProperty()
  @Expose()
  createdAt: Date;
}
