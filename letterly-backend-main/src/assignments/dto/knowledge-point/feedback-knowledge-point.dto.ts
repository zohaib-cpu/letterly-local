import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { KnowledgePointDto } from './knowledge-point.dto';
import { FeedbackTypeDto } from '../feedback/feedback-type.dto';
import { FeedbackKnowledgePointSourceDto } from '../feedback/feedback-knowledge-point-source.dto';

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
  @ApiProperty({ type: 'number' })
  paragraphNumber: number;

  @Expose()
  @ApiProperty({ type: 'number' })
  grade: number;
}
