import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsDate, IsInt, IsOptional } from 'class-validator';

export class TimedStudentStatisticSearchDto {
  @IsDate()
  @ApiProperty({ required: true })
  dateFrom: Date;

  @IsDate()
  @ApiProperty({ required: true })
  dateTo: Date;

  @IsOptional()
  @IsInt({ each: true })
  @Transform(({ value }) => {
    return Array.isArray(value)
      ? value.map((item) => Number(item))
      : [Number(value)];
  })
  @ApiProperty({
    type: [Number],
    description: 'Array of comma-separated class IDs',
    required: false,
  })
  classIds: number[] = [];
}
