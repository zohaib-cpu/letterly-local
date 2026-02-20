import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsOptional,
  IsPhoneNumber,
  IsString,
} from 'class-validator';
import { Match } from '../../../common/validators/match.validator';
import { PasswordPolicy } from '../../../password-policies/password-policy.validator';
import { USER_TYPE } from '../../constants/user-type.constant';
import { Transform } from 'class-transformer';

export class PostRegisterParentDto {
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

  @ApiPropertyOptional({ type: 'object', required: false })
  @IsOptional()
  userAnswers?: Record<string, string[]>;

  @ApiProperty({
    description:
      'Password must be at least 8 characters long, contain at least 1 symbol, 1 number, and 1 uppercase letter',
  })
  @PasswordPolicy(USER_TYPE.PARENT)
  @IsString()
  password: string;

  @ApiProperty()
  @IsString()
  @Match('password', { message: 'passwords do not match' })
  confirmPassword: string;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiPropertyOptional()
  @IsPhoneNumber()
  @IsOptional()
  phone?: string;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true' || obj[key] === true)
  termsAccepted?: boolean = null;

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => obj[key] === 'true' || obj[key] === true)
  smsAccepted?: boolean = null;
}
