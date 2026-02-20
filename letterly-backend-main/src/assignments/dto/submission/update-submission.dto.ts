import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsOptional } from 'class-validator';
import { UpsertFeedbackGradeDto } from '../feedback/upsert-feedback-grade.dto';
import { UpsertFeedbackKnowledgePointDto } from '../feedback/upsert-feedback-knowledge-point.dto';
import { Type } from 'class-transformer';
import { TransformBooleanString } from '../../../util/transform-boolean-string';

export class UpdateSubmissionDto {
  @ApiPropertyOptional({
    type: 'array',
    items: { type: 'string', format: 'binary' },
  })
  @IsOptional()
  @IsArray()
  files?: Express.Multer.File[];

  @ApiPropertyOptional()
  @IsOptional()
  autosaveContent?: Record<string, any>;

  @ApiPropertyOptional({ type: [UpsertFeedbackGradeDto] })
  @IsOptional()
  @Type(() => UpsertFeedbackGradeDto)
  feedbackGrades?: UpsertFeedbackGradeDto[];

  @ApiPropertyOptional({ type: [UpsertFeedbackKnowledgePointDto] })
  @IsOptional()
  @Type(() => UpsertFeedbackKnowledgePointDto)
  knowledgePoints?: UpsertFeedbackKnowledgePointDto[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  @TransformBooleanString()
  plagiarized?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  plagiarizedDate?: Date;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  @TransformBooleanString()
  feedbackComplete?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  @TransformBooleanString()
  readyToBePublished?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  readyToBePublishedAt?: Date;

  @ApiPropertyOptional({
    type: [Number],
    description: 'The IDs of the files to remove',
    required: false,
  })
  @IsOptional()
  filesToRemove?: number[];

  @ApiPropertyOptional()
  @IsOptional()
  internalNotes?: string;

  @ApiPropertyOptional()
  @IsOptional()
  feedbackText?: string;
}
