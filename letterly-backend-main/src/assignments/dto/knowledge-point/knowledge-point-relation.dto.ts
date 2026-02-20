import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { Type } from 'class-transformer';
import { KnowledgePointDto } from './knowledge-point.dto';

export enum KnowledgePointOwnerType {
  Assignment = 'Assignment',
  Class = 'Class',
  Lesson = 'Lesson',
  Organization = 'Organization',
}

export class KnowledgePointRelationDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  @Type(() => KnowledgePointDto)
  knowledgePoint: KnowledgePointDto;

  @Expose()
  @ApiProperty({ type: 'number' })
  order: number;

  @Expose()
  @ApiProperty()
  ownerName: string;

  @Expose()
  @ApiProperty({ enum: KnowledgePointOwnerType })
  ownerType: KnowledgePointOwnerType;
}
