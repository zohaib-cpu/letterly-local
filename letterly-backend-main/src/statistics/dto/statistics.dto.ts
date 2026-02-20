import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';

export class StatisticDto {
  @ApiProperty()
  @Expose()
  @Transform(({ value }) => Math.round(value))
  wordWritten: number;

  @ApiProperty()
  @Expose()
  @Transform(({ value }) => Math.round(value))
  skillImproved: number;

  @ApiProperty()
  @Expose()
  @Transform(({ value }) => Math.round(value))
  timeSpentStudying: number;

  @ApiProperty()
  @Expose()
  @Transform(({ value }) => Math.round(value))
  numberAssignments: number;

  @ApiProperty()
  @Expose()
  @Transform(({ value }) => Math.round(value))
  numberArticlesPublished: number;

  @ApiProperty()
  @Expose()
  @Transform(({ value }) => Math.round(value))
  feedbackRevisedPercentage: number;

  @ApiProperty()
  @Expose()
  @Transform(({ value }) => Math.round(value))
  averageGrade: number;

  @ApiProperty()
  @Expose()
  @Transform(({ value }) => Math.round(value))
  assignmentsOnTimePercentage: number;

  @ApiPropertyOptional()
  @Expose()
  @Transform(({ value }) => Math.round(value || 0))
  numberAssignmentsVer2?: number;
}
