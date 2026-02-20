import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Transform } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsPhoneNumber,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';
import {
  DATE_REGEX,
  PASSWORDS,
} from '../../../common/constants/rules.constant';
import { Match } from '../../../common/validators/match.validator';
import { USER_LINK_TYPE_PARENT_GUARDIAN } from '../../constants/user-link-type.constant';
import { PasswordPolicy } from '../../../password-policies/password-policy.validator';
import { USER_TYPE } from '../../constants/user-type.constant';

@Expose()
export class CreateStudentByParentDto {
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

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  suffix?: string;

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
  @Transform(({ value }) => {
    if (value === '') {
      return undefined;
    }

    return value;
  })
  phone?: string;

  @ApiProperty({
    description:
      'Password must be at least 8 characters long, contain at least 1 symbol, 1 number, and 1 uppercase letter',
  })
  @MinLength(PASSWORDS.minLength)
  @IsString()
  @PasswordPolicy(USER_TYPE.STUDENT)
  password: string;

  @ApiProperty()
  @IsString()
  @Match('password', { message: 'passwords do not match' })
  confirmPassword: string;

  @ApiProperty({
    description: 'Relationship between the student and the parent/guardian',
    enum: Object.values(USER_LINK_TYPE_PARENT_GUARDIAN),
  })
  @IsEnum(Object.values(USER_LINK_TYPE_PARENT_GUARDIAN))
  relationship: number;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  bioDescription?: string;

  @ApiPropertyOptional({ type: 'string', format: 'binary', required: false })
  @IsOptional()
  bioPicture?: Express.Multer.File;
}
