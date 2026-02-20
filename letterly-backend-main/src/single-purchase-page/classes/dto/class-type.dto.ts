import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class SppClassTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  @Type(() => Number)
  public id: number;

  @Expose()
  @ApiProperty()
  classType: string;
}
