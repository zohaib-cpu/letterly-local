import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class SubmissionStatusTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  submissionStatusTypeName: string;

  @Expose()
  @ApiProperty()
  textColor?: string;

  @Expose()
  @ApiProperty()
  boxColor?: string;
}
