import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDate,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { IsUnique } from '../../../common/validators/is-unique.validator';
import { Program } from '../../entities/program.entity';

export class CreateProgramDto {
  @ApiProperty()
  @IsString()
  @IsUnique(Program, { message: 'Program name must be unique' })
  programName: string;

  @ApiProperty()
  @IsNumber()
  costUSD: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  languageId?: number;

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

  @ApiPropertyOptional({ default: 0 })
  @IsNumber()
  @IsOptional()
  order?: number = 0;
}
