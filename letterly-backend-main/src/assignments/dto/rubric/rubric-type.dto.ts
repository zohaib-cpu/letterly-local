import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { RubricNameDto } from './rubric-name.dto';

export class RubricTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  @Type(() => RubricNameDto)
  rubricName: RubricNameDto;

  @Expose()
  @ApiProperty()
  code: string;

  @Expose()
  @ApiProperty({ type: 'number' })
  maxGrade: number;

  @Expose()
  @ApiProperty()
  totalGrade: boolean;

  @Expose()
  @ApiProperty()
  rubricType: string;

  @Expose()
  @ApiProperty({ type: 'number' })
  order: number;
}
