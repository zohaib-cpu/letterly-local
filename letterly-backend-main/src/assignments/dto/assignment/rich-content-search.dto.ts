import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class RichContentSearchDto {
  @ApiPropertyOptional({
    description: 'Number of results to return',
    minimum: 1,
    maximum: 100,
    default: 20,
  })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;

  @ApiPropertyOptional({
    description: 'Filter by student ID',
  })
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsInt()
  studentId?: number;

  @ApiPropertyOptional({
    description: 'Filter by submission type (DRAFT or FEEDBACK)',
    enum: ['DRAFT', 'FEEDBACK'],
  })
  @IsOptional()
  @IsString()
  @IsIn(['DRAFT', 'FEEDBACK'])
  submissionType?: string;

  @ApiPropertyOptional({
    description: 'Only show submissions with highlighting/comment data',
    default: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  withHighlights?: boolean = false;

  @ApiPropertyOptional({
    description: 'Only show submissions from last 30 days',
    default: false,
  })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  recent?: boolean = false;

  @ApiPropertyOptional({
    description: 'Search mode: submissions, students, assignments, complete',
    enum: ['submissions', 'students', 'assignments', 'complete'],
    default: 'assignments',
  })
  @IsOptional()
  @IsString()
  @IsIn(['submissions', 'students', 'assignments', 'complete'])
  mode?: string = 'assignments';
}
