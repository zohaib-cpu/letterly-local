import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class VideoCommentDto {
  @ApiProperty({ type: 'number' })
  @Expose()
  id: number;

  @ApiProperty({ type: 'number' })
  @Expose()
  submissionVideoId: number;

  @ApiProperty({ type: 'number' })
  @Expose()
  authorId: number;
  author?: {
    id: number;
    firstName: string;
    lastName: string;
    fullUserName: string;
  };
  @ApiPropertyOptional({ type: 'number' })
  knowledgePointId?: number;

  @ApiPropertyOptional({
    type: 'object',
    example: { id: 1, name: 'Knowledge Point 1', code: 'KP1' },
  })
  knowledgePoint?: {
    id: number;
    name: string;
    code: string;
  };

  @ApiPropertyOptional({ type: 'number' })
  parentCommentId?: number;

  @ApiProperty({ type: 'boolean' })
  @Expose()
  isStudentComment: boolean;

  @ApiPropertyOptional({ type: 'number' })
  @Expose()
  timestamp?: number; // seconds in video

  @ApiProperty({ type: 'string' })
  @Expose()
  comment: string;

  @ApiPropertyOptional({ type: 'string' })
  @Expose()
  muxReplyAssetId?: string;

  @ApiPropertyOptional({ type: 'string' })
  @Expose()
  muxReplyPlaybackId?: string;

  @ApiProperty({ type: 'boolean' })
  @Expose()
  isAIGenerated: boolean;

  @ApiProperty({ type: 'date' })
  @Expose()
  createdAt: Date;

  @ApiProperty({ type: 'date' })
  @Expose()
  updatedAt: Date;

  @ApiPropertyOptional({
    type: 'array',
    example: [{ id: 1, comment: 'Reply 1' }],
  })
  replies?: VideoCommentDto[]; // Nested replies for threaded display
}
