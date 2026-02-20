import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateStudentDto } from './create-student.dto';
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsPhoneNumber,
  IsString,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateStudentDto extends PartialType(CreateStudentDto) {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  suffix?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  address1?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  address2?: string;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  city?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  country?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  stateProvince?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  postalCode?: number;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true')
  sameAsBillingAddress?: boolean;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  billingAddress1?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  billingAddress2?: string;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  billingCity?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  billingCountry?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  billingStateProvince?: number;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  billingPostalCode?: number;

  @ApiPropertyOptional()
  @IsPhoneNumber()
  @IsOptional()
  phoneNumber?: string;
}
