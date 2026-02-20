import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UserLinkStatusDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  @Expose()
  code: string;

  @ApiProperty()
  @Expose()
  status: string;
}
