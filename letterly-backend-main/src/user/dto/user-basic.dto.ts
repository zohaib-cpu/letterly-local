import { ApiProperty } from '@nestjs/swagger';

import { Expose } from 'class-transformer';

export class BasicUserDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty()
  firstName: string;

  @ApiProperty({ required: false, nullable: true })
  middleName?: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  suffix: string;

  @ApiProperty()
  fullUserName: string;
}
