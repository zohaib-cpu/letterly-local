import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsOptional,
  IsPhoneNumber,
  IsString,
  Matches,
} from 'class-validator';
import { DATE_REGEX } from '../../../common/constants/rules.constant';

export class CreateStudentDto {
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
  @Matches(DATE_REGEX)
  @IsString()
  dateOfBirth: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiPropertyOptional()
  @IsPhoneNumber()
  @IsOptional()
  phone?: string;

  @ApiProperty({
    description: 'Household exact name (creates if do not exists)',
  })
  @IsString()
  household: string;
}
