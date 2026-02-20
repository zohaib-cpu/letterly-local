import {
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsNumber,
  IsString,
  IsUrl,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateExternalDocumentDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsUrl()
  url?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsUrl()
  videoUrl?: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsBoolean()
  published: boolean;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  pictureId?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  readingDifficultyLevelId?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsNumber()
  documentAccessPermissionId?: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  title: string;
}
