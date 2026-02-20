import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class UserRoleTypeDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @Expose()
  @ApiProperty()
  roleTypeCode: string;

  @Expose()
  @ApiProperty()
  roleTypeName: string;
}
