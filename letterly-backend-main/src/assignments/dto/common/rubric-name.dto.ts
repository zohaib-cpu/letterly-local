import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class RubricNameDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  rubricName: string;
}
