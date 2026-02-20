import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateClassTopicDto {
  @ApiProperty({ type: 'number' })
  @IsNumber()
  classId: number;

  @ApiPropertyOptional({ type: 'number', nullable: true })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === '' || value === 'null' || value === null) return null;
    return value;
  })
  coachId?: number | null;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
  })
  @IsOptional()
  image?: Express.Multer.File;

  @ApiPropertyOptional({
    type: 'array',
    items: { type: 'string', format: 'binary' },
    nullable: true,
  })
  @Transform(({ value }) => {
    if (!value) return [];

    return value;
  })
  @IsArray()
  @IsOptional()
  classTopicCoachFiles?: Express.Multer.File[];

  @ApiPropertyOptional({
    type: 'array',
    items: { type: 'string', format: 'binary' },
    nullable: true,
  })
  @IsArray()
  @IsOptional()
  classTopicStudentFiles?: Express.Multer.File[];

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @Transform(({ value }) => {
    if (
      value === '' ||
      value === 'null' ||
      value === null ||
      value === undefined
    )
      return null;
    return value;
  })
  description?: string | null;

  @ApiProperty()
  @IsString()
  title: string;

  @ApiProperty({ required: true, type: 'number' })
  @IsNumber()
  publicationTypeId: number;

  @ApiProperty({ default: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  active: boolean = false;

  @ApiProperty({ required: false, default: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  closed?: boolean;

  @ApiProperty({ required: false, default: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  archive?: boolean;

  @ApiPropertyOptional({ type: 'number', default: 0 })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  readonly order?: number;

  @ApiPropertyOptional({ type: 'number', nullable: true })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === '' || value === 'null' || value === null) return null;
    return value;
  })
  rubricNameId?: number | null;

  @ApiPropertyOptional({
    type: 'object',
    additionalProperties: {
      type: 'object',
      properties: {
        isDownloadable: { type: 'boolean' },
      },
    },
    description:
      'Object with document IDs as keys and object with isDownloadable as values',
    required: false,
    example: {
      '1': { isDownloadable: true },
      '2': { isDownloadable: true },
    },
  })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    }
    return value;
  })
  @IsOptional()
  classTopicCoachFilesFlags?: Record<number, { isDownloadable: boolean }>;

  @ApiPropertyOptional({
    type: 'object',
    additionalProperties: {
      type: 'object',
      properties: {
        isDownloadable: { type: 'boolean' },
      },
    },
    description:
      'Object with document IDs as keys and object with isDownloadable as values',
    required: false,
    example: {
      '1': { isDownloadable: true },
      '2': { isDownloadable: true },
    },
  })
  @Transform(({ value }) => {
    if (typeof value === 'string') {
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    }
    return value;
  })
  @IsOptional()
  classTopicStudentFilesFlags?: Record<number, { isDownloadable: boolean }>;
}
