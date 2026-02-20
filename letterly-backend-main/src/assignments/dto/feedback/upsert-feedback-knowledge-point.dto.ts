import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsString } from 'class-validator';

export class UpsertFeedbackKnowledgePointDto {
  @ApiProperty()
  @IsNumber()
  @IsInt()
  knowledgePoint: number;

  @ApiProperty()
  @IsString()
  feedback: string;

  @ApiProperty()
  @IsString()
  sequenceOfText: string;

  @ApiProperty()
  @IsNumber()
  @IsInt()
  paragraphNumber: number;

  @ApiProperty()
  @IsNumber()
  @IsInt()
  grade: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsInt()
  feedbackKnowledgePointSource?: number;
}
