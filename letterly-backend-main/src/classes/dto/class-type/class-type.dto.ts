import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class ClassTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  @Type(() => Number)
  public id: number;

  @Expose()
  @ApiProperty()
  classType: string;
}
