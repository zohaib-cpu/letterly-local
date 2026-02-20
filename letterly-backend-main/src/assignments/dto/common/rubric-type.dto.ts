import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { RubricNameDto } from './rubric-name.dto';

export class RubricTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @ApiProperty()
  @Expose()
  @Type(() => RubricNameDto)
  rubricName: RubricNameDto;

  @Expose()
  @ApiProperty()
  rubricType: string;

  @Expose()
  @ApiProperty()
  maxGrade: number;

  @Expose()
  @ApiProperty()
  totalGrade: boolean;

  @Expose()
  @ApiProperty()
  code: string;

  @Expose()
  @ApiProperty()
  order: number;
}
