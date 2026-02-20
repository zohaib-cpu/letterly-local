import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class SubmissionVideoDto {
  @ApiProperty({
    description: 'Unique identifier for the submission video',
    example: 1,
  })
  @Expose()
  id: number;

  @ApiProperty({
    description: 'ID of the associated submission',
    example: 123,
  })
  @Expose()
  submissionId: number;

  @ApiProperty({
    description: 'Mux asset ID for the video',
    example: 'asset_1234567890',
  })
  @Expose()
  muxAssetId: string;

  @ApiProperty({
    description: 'Mux playback ID for the video',
    example: 'playback_1234567890',
  })
  @Expose()
  muxPlaybackId: string;

  @ApiPropertyOptional({
    description: 'Original filename of the video',
    example: 'my-video.mp4',
  })
  @Expose()
  fileName?: string;

  @ApiPropertyOptional({
    description: 'File size in bytes',
    example: 10485760,
  })
  @Expose()
  fileSize?: number;

  @ApiPropertyOptional({
    description: 'Video duration in seconds',
    example: 120,
  })
  @Expose()
  duration?: number;

  @ApiPropertyOptional({
    description: 'Video metadata (width, height, format, bitrate, etc.)',
    example: { width: 1920, height: 1080, format: 'mp4', bitrate: 2000000 },
  })
  @Expose()
  videoMetadata?: Record<string, any>;

  @ApiProperty({
    description: 'Whether the video has been processed by AI',
    example: false,
  })
  @Expose()
  aiProcessed: boolean;

  @ApiPropertyOptional({
    description: 'Timestamp when AI processing was completed',
    example: '2025-10-07T10:30:00Z',
  })
  @Expose()
  aiProcessedAt?: Date;

  @ApiProperty({
    description: 'Timestamp when the record was created',
    example: '2025-10-07T10:00:00Z',
  })
  @Expose()
  createdAt: Date;

  @ApiProperty({
    description: 'Timestamp when the record was last updated',
    example: '2025-10-07T10:30:00Z',
  })
  @Expose()
  updatedAt: Date;
}
