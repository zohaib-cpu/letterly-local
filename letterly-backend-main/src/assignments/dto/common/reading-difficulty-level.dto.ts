import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class ReadingDifficultyLevelDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  level: number;

  @Expose()
  @ApiProperty()
  description: string;
}
