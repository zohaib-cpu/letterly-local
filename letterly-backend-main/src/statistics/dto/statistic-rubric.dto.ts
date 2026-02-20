import { ApiProperty } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';

export class StatisticRubricDto {
  @Expose()
  @ApiProperty()
  rubricTypeName: string;

  @Expose()
  @ApiProperty()
  @Transform(({ value }) => parseFloat(value))
  avgLastGrade: number;

  @Expose()
  @ApiProperty()
  @Transform(({ value }) => parseFloat(value))
  lastGrade: number;

  @Expose()
  @ApiProperty()
  rubricName: string;

  @Expose()
  @ApiProperty()
  totalGrade: boolean;
}

// DTO for the array of rubric items
export class AggregatedStatisticRubricDto {
  @Expose()
  @ApiProperty({ type: [StatisticRubricDto] })
  rubrics: StatisticRubricDto[];
}

export class GroupedStatisticRubricDto {
  @Expose()
  @ApiProperty()
  rubricName: string;

  @Expose()
  @ApiProperty({ type: [StatisticRubricDto] })
  rubrics: StatisticRubricDto[];
}
