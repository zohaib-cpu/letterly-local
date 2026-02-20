import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
export class SimpleCourseDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  @Type(() => Number)
  public id: number;

  @ApiProperty({ type: 'number' })
  @Expose()
  order: number;

  @ApiProperty()
  @Expose()
  courseName: string;

  @ApiProperty({ type: 'boolean' })
  @Expose()
  purchasable: boolean;
}
