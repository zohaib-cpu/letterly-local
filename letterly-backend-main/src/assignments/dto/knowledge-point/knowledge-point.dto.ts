import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { KnowledgePointClassificationDto } from './knowledge-point-classification.dto';

export class KnowledgePointDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  code: string;

  @Expose()
  @ApiProperty()
  @Type(() => KnowledgePointClassificationDto)
  knowledgePointClassification: KnowledgePointClassificationDto;

  @Expose()
  @ApiProperty()
  knowledgePointName: string;

  @Expose()
  @ApiProperty({ type: 'number' })
  order: number;
}
