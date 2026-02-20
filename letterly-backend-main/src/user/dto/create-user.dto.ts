import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty()
  @IsString()
  firstName: string;

  @ApiProperty({ required: false, nullable: true })
  @IsString()
  @IsOptional()
  middleName?: string;

  @ApiProperty()
  @IsString()
  lastName: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  suffix?: string;

  @ApiProperty()
  @IsString()
  address1: string;

  @ApiProperty({ required: false, nullable: true })
  @IsString()
  @IsOptional()
  address2?: string;

  @ApiProperty()
  @IsNumber()
  city: number;

  @ApiProperty()
  @IsNumber()
  country: number;

  @ApiProperty()
  @IsNumber()
  stateProvince: number;

  @ApiProperty()
  @IsNumber()
  postalCode: number;

  @ApiProperty()
  @IsBoolean()
  sameAsBillingAddress: boolean;

  @ApiProperty()
  billingAddress1: string;

  @ApiProperty()
  @IsOptional()
  billingAddress2?: string;

  @ApiProperty()
  @IsOptional()
  billingCity?: number;

  @ApiProperty()
  @IsOptional()
  billingCountry?: number;

  @ApiProperty()
  @IsOptional()
  billingStateProvince?: number;

  @ApiProperty()
  @IsOptional()
  billingPostalCode?: number;

  @ApiProperty({
    required: false,
    nullable: true,
    pattern: '^\\d{4}-\\d{2}-\\d{2}$',
    description: 'Date of birth in YYYY-MM-DD format',
  })
  @IsOptional()
  @MaxLength(10)
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Date must be in YYYY-MM-DD format',
  })
  @IsDateString({ strict: true })
  dateOfBirth?: string;

  @ApiProperty()
  @IsString()
  @IsOptional()
  bioDescription?: string;

  @ApiProperty()
  @IsNumber()
  @IsOptional()
  groupNumber?: number;
}
