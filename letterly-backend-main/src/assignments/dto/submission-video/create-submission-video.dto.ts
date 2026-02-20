import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  IsOptional,
  IsNumber,
  IsObject,
} from 'class-validator';

export class CreateSubmissionVideoDto {
  @ApiProperty({
    description: 'Mux asset ID for the video',
    example: 'asset_1234567890',
  })
  @IsNotEmpty()
  @IsString()
  muxAssetId: string;

  @ApiProperty({
    description: 'Mux playback ID for the video',
    example: 'playback_1234567890',
  })
  @IsNotEmpty()
  @IsString()
  muxPlaybackId: string;

  @ApiPropertyOptional({
    description: 'Original filename of the video',
    example: 'my-video.mp4',
  })
  @IsOptional()
  @IsString()
  fileName?: string;

  @ApiPropertyOptional({
    description: 'File size in bytes',
    example: 10485760,
  })
  @IsOptional()
  @IsNumber()
  fileSize?: number;

  @ApiPropertyOptional({
    description: 'Video duration in seconds',
    example: 120,
  })
  @IsOptional()
  @IsNumber()
  duration?: number;

  @ApiPropertyOptional({
    description: 'Video metadata (width, height, format, bitrate, etc.)',
    example: { width: 1920, height: 1080, format: 'mp4', bitrate: 2000000 },
  })
  @IsOptional()
  @IsObject()
  videoMetadata?: Record<string, any>;
}
