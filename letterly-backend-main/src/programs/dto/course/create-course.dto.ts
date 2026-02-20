import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsDate,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  ValidateIf,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { Exists } from '../../../common/validators/exists.validator';
import { Language } from '../../../languages/entities/language.entity';
import { Program } from '../../entities/program.entity';

export class CreateCourseDto {
  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  @Exists(Language, {
    message: 'Language not found',
  })
  languageId?: number;

  @ApiProperty()
  @IsString()
  courseName: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  courseSubName?: string;

  @ApiProperty()
  @IsNumber()
  @Exists(Program, {
    message: 'Program not found',
  })
  programId: number;

  @ApiProperty({
    type: [Number],
    required: false,
    nullable: true,
    description: 'Class IDs',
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
  classIds: number[] | null;

  @ApiProperty()
  @IsNumber()
  costUSD: number;

  @ApiProperty()
  @IsBoolean()
  subscription: boolean;

  @ApiPropertyOptional()
  @IsDate()
  @IsOptional()
  subscriptionFrom?: Date | null;

  @ApiPropertyOptional()
  @IsDate()
  @IsOptional()
  subscriptionTo?: Date | null;

  @ApiProperty()
  @IsBoolean()
  active: boolean;

  @ApiProperty()
  @IsBoolean()
  purchasable: boolean;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
  })
  @IsOptional()
  largePicture?: Express.Multer.File;

  @ApiPropertyOptional({ default: 0 })
  @IsNumber()
  @IsOptional()
  order?: number = 0;
}
