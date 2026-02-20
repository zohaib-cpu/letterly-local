import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';
import { TimedStudentStatisticSearchDto } from 'src/statistics/dto/timed-student-statistic-search.dto';

export class TimedCoachStatisticSearchDto extends TimedStudentStatisticSearchDto {
  @IsOptional()
  @IsInt({ each: true })
  @Transform(({ value }) => {
    return Array.isArray(value)
      ? value.map((item) => Number(item))
      : [Number(value)];
  })
  @ApiProperty({
    type: [Number],
    description: 'Array of comma-separated student IDs',
    required: false,
  })
  studentIds: number[] = [];
}
