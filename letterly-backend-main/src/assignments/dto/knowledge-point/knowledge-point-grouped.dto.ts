import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { KnowledgePointDto } from './knowledge-point.dto';

export class KnowledgePointGroupedDto {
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

  @Expose()
  @Type(() => KnowledgePointDto)
  @ApiProperty({ type: () => KnowledgePointDto })
  knowledgePoints: KnowledgePointDto[];
}
