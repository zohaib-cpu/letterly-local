import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNumber,
  IsOptional,
  IsPhoneNumber,
  IsString,
  Matches,
} from 'class-validator';
import { DATE_REGEX } from '../../../common/constants/rules.constant';

export class CreateCoachDto {
  @ApiProperty()
  @IsString()
  firstName: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  middleName?: string;

  @ApiProperty()
  @IsString()
  lastName: string;

  @ApiProperty({
    description: 'Date of birth in the format YYYY-MM-DD',
  })
  @Matches(DATE_REGEX, {
    message: 'Invalid date of birth. Format: YYYY-MM-DD',
  })
  @IsString()
  dateOfBirth: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsPhoneNumber()
  phone: string;

  @ApiProperty()
  @IsString()
  address1: string;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  cityId: number;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  countryId: number;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  stateProvinceId: number;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  postalCodeId: number;

  @ApiProperty({
    type: 'array',
    items: {
      type: 'object',
      properties: {
        educationalSchool: { type: 'string' },
        graduationYear: { type: 'number' },
      },
    },
    required: false,
    description:
      'Array of educational backgrounds in format [{ educationalSchool: string, graduationYear: number }]',
  })
  @IsOptional()
  educationalBackground?: Array<{
    educationalSchool: string;
    graduationYear: number;
  }>;
}
