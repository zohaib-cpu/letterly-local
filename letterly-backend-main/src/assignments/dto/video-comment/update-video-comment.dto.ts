import {
  IsString,
  IsNumber,
  IsOptional,
  IsBoolean,
  Min,
} from 'class-validator';

export class UpdateVideoCommentDto {
  @IsOptional()
  @IsString()
  comment?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  timestamp?: number; // seconds in video

  @IsOptional()
  @IsNumber()
  knowledgePointId?: number;

  @IsOptional()
  @IsNumber()
  parentCommentId?: number; // For reply threads

  @IsOptional()
  @IsBoolean()
  isStudentComment?: boolean;

  @IsOptional()
  @IsString()
  muxReplyAssetId?: string;

  @IsOptional()
  @IsString()
  muxReplyPlaybackId?: string;

  @IsOptional()
  @IsBoolean()
  isAIGenerated?: boolean;
}
