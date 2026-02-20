import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { SubmissionTypeUsageTypeDto } from './submission-type-usage-type.dto';

export class SubmissionTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty({ type: 'number' })
  @Type(() => SubmissionTypeUsageTypeDto)
  submissionTypeUsageType: SubmissionTypeUsageTypeDto;

  @Expose()
  @ApiProperty()
  submissionTypeName: string;

  @Expose()
  @ApiProperty({ type: 'number', default: 1 })
  round: number;
}
