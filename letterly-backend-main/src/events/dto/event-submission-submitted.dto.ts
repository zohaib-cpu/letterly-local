import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class EventSubmissionSubmittedDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  submissionId: number;

  @ApiProperty({ type: 'number' })
  @Expose()
  organizationId: number;
}
