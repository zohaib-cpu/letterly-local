import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsString,
  IsDate,
  IsBoolean,
  IsInt,
  IsOptional,
  IsArray,
  IsNumber,
  ValidateIf,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { CanClassBeCloned } from '../../validators/can-class-be-cloned.validator';
import { CLASS_TYPE } from '../../constants/class-type.constant';

export class CreateClassDto {
  @IsString()
  @IsNotEmpty()
  @Type(() => String)
  @ApiProperty({ example: 'Class 1' })
  readonly className: string;

  @ApiPropertyOptional({ example: 'Class description' })
  @IsString()
  @IsOptional()
  @Type(() => String)
  readonly description?: string;

  @ApiPropertyOptional({
    description: 'Formatted class overview with paragraphs and bullets',
  })
  @IsString()
  @IsOptional()
  @Type(() => String)
  readonly classOverview?: string;

  @ApiPropertyOptional({
    type: [String],
    description: 'Array of learning objectives/bullet points',
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  readonly whatYoullLearn?: string[];

  @ApiPropertyOptional({
    type: 'number',
    description: 'ID of related bootcamp course for upgrade promotion',
  })
  @Transform(({ value }) => {
    if (value === '' || value === 'null' || value === null || value === undefined) return null;
    const num = Number(value);
    return isNaN(num) ? null : num;
  })
  @ValidateIf((o, value) => value !== null && value !== undefined)
  @IsNumber()
  @IsOptional()
  readonly relatedBootcampCourseId?: number | null;

  @ApiPropertyOptional({
    description: 'Custom text to display in banner byline area (for bootcamp classes)',
  })
  @IsString()
  @IsOptional()
  @Transform(({ value }) => {
    if (value === '' || value === 'null' || value === null) return null;
    return value;
  })
  @Type(() => String)
  readonly bylineText?: string | null;

  @ApiProperty({
    type: [Number],
    required: false,
    nullable: true,
    description: 'Course IDs',
  })
  @IsArray()
  @IsNumber({}, { each: true })
  @ValidateIf((value) => value !== null)
  @IsOptional()
  @Transform(({ value }) => {
    if (value === '0' || value === '' || value === 'null' || value === null) {
      return null;
    }

    if (Array.isArray(value)) {
      return value;
    }

    if (value.indexOf(',') !== -1) {
      return value.split(',').map(Number);
    }

    if (IsInt(value)) {
      return [Number(value)];
    }

    return undefined;
  })
  courseIds: number[] | null;

  @ApiPropertyOptional({
    type: 'number',
    example: 1,
    default: CLASS_TYPE.BOOT_CAMP,
  })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  readonly classTypeId?: number = CLASS_TYPE.BOOT_CAMP;

  @ApiPropertyOptional({ type: 'number', nullable: true })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === '' || value === 'null' || value === null) return null;
    return value;
  })
  readonly coachId?: number | null;

  @ApiProperty()
  @IsDate()
  @IsNotEmpty()
  @Transform(({ value }) => {
    let newDate = undefined;

    if (!value) {
      newDate = new Date();
    } else {
      newDate = new Date(value);
    }

    if (isNaN(newDate.getTime())) {
      throw new Error('Invalid date format');
    }

    return newDate;
  })
  @Type(() => String)
  readonly startAt: Date;

  @ApiPropertyOptional()
  @IsDate()
  @IsOptional()
  @Transform(({ value }) => {
    if (!value) return undefined;
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      throw new Error('Invalid date format');
    }
    return date;
  })
  @Type(() => String)
  readonly endAt?: Date;

  @ApiProperty({ default: false })
  @IsBoolean()
  @Transform(({ obj, key }) => obj[key] === 'true')
  readonly closed: boolean = false;

  @ApiProperty({ default: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  readonly active: boolean = false;

  @ApiProperty({ default: false })
  @IsBoolean()
  @Transform(({ obj, key }) => obj[key] === 'true')
  readonly archived: boolean = false;

  @ApiPropertyOptional({ type: 'number', default: 0 })
  @IsInt()
  @IsOptional()
  @Type(() => Number)
  readonly order?: number;

  @ApiPropertyOptional({
    type: 'array',
    items: { type: 'string', format: 'binary' },
    nullable: true,
  })
  @Transform(({ value }) => {
    // Return empty array if value is null/undefined
    if (!value) return [];
    // Return the value as is if it's already an array
    return value;
  })
  @IsArray()
  @IsOptional()
  classCoachFiles?: Express.Multer.File[];

  @ApiPropertyOptional({
    type: 'array',
    items: { type: 'string', format: 'binary' },
    nullable: true,
  })
  @Transform(({ value }) => {
    // Return empty array if value is null/undefined
    if (!value) return [];
    // Return the value as is if it's already an array
    return value;
  })
  @IsArray()
  @IsOptional()
  classStudentFiles?: Express.Multer.File[];

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
  })
  @IsOptional()
  iconPicture?: Express.Multer.File;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
  })
  @IsOptional()
  smallPicture?: Express.Multer.File;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
  })
  @IsOptional()
  largePicture?: Express.Multer.File;

  @ApiPropertyOptional({ type: 'number', nullable: true })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === '' || value === 'null' || value === null) return null;
    return value;
  })
  rubricNameId?: number | null;

  @ApiProperty({ default: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  readonly isTemplate: boolean = false;

  @ApiPropertyOptional({ type: 'number' })
  @IsNumber()
  @CanClassBeCloned()
  @IsOptional()
  readonly cloneFromClassId?: number;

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
  classCoachFilesFlags?: Record<number, { isDownloadable: boolean }>;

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
  classStudentFilesFlags?: Record<number, { isDownloadable: boolean }>;

  @ApiPropertyOptional({ default: true })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  readonly purchasable?: boolean = true;
}
