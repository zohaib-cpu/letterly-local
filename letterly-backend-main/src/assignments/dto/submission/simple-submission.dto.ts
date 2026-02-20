import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class SimpleSubmissionDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  submissionAt: Date;
}
