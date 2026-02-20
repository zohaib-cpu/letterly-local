import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { RubricTypeDto } from './rubric-type.dto';

export class FeedbackGradeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  @Type(() => RubricTypeDto)
  rubricType: RubricTypeDto;

  @Expose()
  @ApiProperty()
  grade: number;

  @Expose()
  @ApiProperty()
  order: number;
}
