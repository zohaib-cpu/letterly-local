import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

export class BootcampCourseDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  @Type(() => Number)
  public id: number;

  @ApiProperty()
  @Expose()
  courseName: string;

  @ApiProperty({ type: 'number' })
  @Expose()
  @Type(() => Number)
  costUSD: number;
}

