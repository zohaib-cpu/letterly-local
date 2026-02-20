import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNumber } from 'class-validator';

export class UpsertFeedbackGradeDto {
  @ApiProperty()
  @IsNumber()
  @IsInt()
  rubricType: number;

  @ApiProperty()
  @IsNumber()
  @IsInt()
  grade: number;
}
