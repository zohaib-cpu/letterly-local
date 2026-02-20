import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UserEmailDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  email: string;

  @ApiProperty()
  @Expose()
  validated: boolean;
}
