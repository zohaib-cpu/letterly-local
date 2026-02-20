import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class InitiateUploadDto {
  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  fileName: string;

  @ApiProperty({ type: 'string' })
  @IsString()
  @IsNotEmpty()
  mimeType: string;

  @ApiPropertyOptional({
    type: 'number',
    required: false,
    description:
      'The size of the file in bytes (if empty, validation will be ignored)',
  })
  @IsInt()
  @Min(1)
  @IsOptional()
  fileSize?: number = undefined;

  @ApiProperty({ type: 'number' })
  @IsInt()
  @Min(1)
  partCount: number;

  @ApiProperty({ required: false, type: 'boolean' })
  @IsBoolean()
  @IsOptional()
  isPublic?: boolean = true;
}
