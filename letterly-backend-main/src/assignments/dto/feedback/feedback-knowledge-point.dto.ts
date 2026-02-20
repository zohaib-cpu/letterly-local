import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { KnowledgePointDto } from '../knowledge-point/knowledge-point.dto';
import { FeedbackTypeDto } from './feedback-type.dto';
import { FeedbackKnowledgePointSourceDto } from './feedback-knowledge-point-source.dto';

export class FeedbackKnowledgePointDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @Expose()
  @ApiProperty()
  @Type(() => KnowledgePointDto)
  knowledgePoint: KnowledgePointDto;

  @Expose()
  @ApiProperty()
  @Type(() => FeedbackTypeDto)
  feedbackType: FeedbackTypeDto;

  @Expose()
  @ApiProperty()
  @Type(() => FeedbackKnowledgePointSourceDto)
  feedbackKnowledgePointSource: FeedbackKnowledgePointSourceDto;

  @Expose()
  @ApiProperty()
  feedback: string;

  @Expose()
  @ApiProperty()
  sequenceOfText: string;

  @Expose()
  @ApiProperty()
  paragraphNumber: number;

  @Expose()
  @ApiProperty()
  grade: number;
}
