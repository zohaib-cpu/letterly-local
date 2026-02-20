import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { CreateAssignmentDocumentTagDto } from './create-assignment-document-tag.dto';

export class CreateAdminAssignmentDto {
  @ApiProperty({ type: 'number' })
  @IsNumber()
  assignmentTypeId: number;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  classTopicId: number;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  assignmentClassificationId: number;

  @ApiProperty()
  @IsString()
  assignmentName: string;

  @ApiProperty()
  @IsString()
  assignmentInstructions: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  assignmentDescription?: string;

  @ApiProperty()
  @IsDate()
  @IsNotEmpty()
  @Transform(({ value }) => {
    if (!value) return undefined;
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      throw new Error('Invalid date format');
    }
    return date;
  })
  @Type(() => String)
  dueDate: Date;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  readingDifficultyLevelId: number;

  @ApiPropertyOptional({ type: 'number', nullable: true })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === '' || value === 'null' || value === null) return null;
    return value;
  })
  rubricNameId?: number | null;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  maxRounds: number;

  @ApiProperty()
  @IsBoolean()
  @Transform(({ obj, key }) => obj[key] === 'true')
  publishingAllowed: boolean;

  @ApiProperty()
  @IsBoolean()
  @Transform(({ obj, key }) => obj[key] === 'true')
  active?: boolean;

  @ApiPropertyOptional({ default: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true' || obj[key] === true)
  isFree?: boolean;

  @ApiPropertyOptional({
    type: 'number',
    description:
      'Minimum word limit for essay type OR minimum duration in seconds for video type',
  })
  @IsNumber()
  @IsOptional()
  essayWordLimitMin?: number;

  @ApiPropertyOptional({
    type: 'number',
    description:
      'Maximum word limit for essay type OR maximum duration in seconds for video type',
  })
  @IsNumber()
  @IsOptional()
  essayWordLimitMax?: number;

  @ApiProperty()
  @IsNumber()
  turnAroundTime: number;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  order: number;

  @ApiPropertyOptional({ type: 'number' })
  @IsNumber()
  @IsOptional()
  assignmentEssayTypeId?: number;

  @ApiPropertyOptional({ type: 'number' })
  @IsNumber()
  @IsOptional()
  assignmentJournalTypeId?: number;

  @ApiPropertyOptional({ type: 'number' })
  @IsNumber()
  @IsOptional()
  assignmentWritingPromptTypeId?: number;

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
  studentFiles?: Express.Multer.File[];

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
  coachFiles?: Express.Multer.File[];

  @ApiPropertyOptional({
    type: [CreateAssignmentDocumentTagDto],
    description: 'Document tags for the assignment',
    example: [
      {
        documentTagTypeId: 1,
        metaDataValue: 'some value',
      },
    ],
  })
  @IsOptional()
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
  @Type(() => CreateAssignmentDocumentTagDto)
  documentTags?: CreateAssignmentDocumentTagDto[];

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
  coachFilesFlags?: Record<number, { isDownloadable: boolean }>;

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
  studentFilesFlags?: Record<number, { isDownloadable: boolean }>;
}
