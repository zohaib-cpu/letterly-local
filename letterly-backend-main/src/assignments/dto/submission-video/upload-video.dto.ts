import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsNumber } from 'class-validator';

export class UploadVideoDto {
  @ApiProperty({
    description: 'Original filename',
    required: false,
    example: 'my-video.mp4',
  })
  @IsOptional()
  @IsString()
  fileName?: string;

  @ApiProperty({
    description: 'Video duration in seconds',
    required: false,
    example: 120,
  })
  @IsOptional()
  @IsNumber()
  duration?: number;

  @ApiProperty({
    description: 'Video metadata as JSON string',
    required: false,
    example: '{"resolution": "1920x1080", "fps": 30}',
  })
  @IsOptional()
  @IsString()
  metadata?: string;
}
