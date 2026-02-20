import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
export class UserTypeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  code: string;

  @ApiProperty()
  @Expose()
  userType: string;
}
