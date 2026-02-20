import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class SubmissionTypeUsageTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  submissionTypeUsageName: string;
}
