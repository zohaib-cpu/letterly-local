import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class FeedbackTypeDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  code: string;

  @Expose()
  @ApiProperty()
  feedbackType: string;
}
