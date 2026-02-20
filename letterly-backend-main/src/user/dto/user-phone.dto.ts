import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UserPhoneDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  phoneNumber: string;

  @ApiProperty()
  @Expose()
  validated: boolean;
}
