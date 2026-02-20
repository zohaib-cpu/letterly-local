import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class KnowledgePointClassificationDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  code: string;

  @Expose()
  @ApiProperty()
  knowledgePointClassificationName: string;

  @Expose()
  @ApiProperty({ type: 'number' })
  order: number;
}
