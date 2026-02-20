import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class TopicDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  topicName: string;
}
