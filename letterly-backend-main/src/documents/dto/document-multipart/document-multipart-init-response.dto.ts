import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  ValidateNested,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class PresignedUrlDto {
  @ApiProperty({
    type: 'number',
    description: 'Part number for multipart upload',
  })
  @IsInt()
  @IsNotEmpty()
  partNumber: number;

  @ApiProperty({
    type: 'string',
    description: 'Signed URL for uploading the part',
  })
  @IsString()
  @IsNotEmpty()
  signedUrl: string;
}

export class InitiateUploadResponseDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  uploadId: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  fileKey: string;

  @ApiProperty({
    type: () => [PresignedUrlDto],
    description: 'Array of presigned URLs for multipart upload',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PresignedUrlDto)
  @IsNotEmpty()
  presignedUrls: PresignedUrlDto[];
}
