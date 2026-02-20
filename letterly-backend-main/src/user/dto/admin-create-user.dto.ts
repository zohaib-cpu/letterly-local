import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsPhoneNumber,
  IsString,
  Matches,
} from 'class-validator';
import { USER_TYPE } from '../constants/user-type.constant';
import { Exists } from '../../common/validators/exists.validator';
import { UserType } from '../entities/user-type.entity';
import { DATE_REGEX } from '../../common/constants/rules.constant';

const userTypeEnum = [
  USER_TYPE.LETTERLY_ADMINISTRATOR,
  USER_TYPE.SUPER_ADMINISTRATOR,
  USER_TYPE.ADMINISTRATOR,
  USER_TYPE.STUDENT,
  USER_TYPE.COACH,
  USER_TYPE.PARENT,
  USER_TYPE.GUARDIAN,
];

export class AdminCreateUserDto {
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
  organizationSlug: string;

  @ApiProperty({
    enum: userTypeEnum,
  })
  @Exists(UserType)
  @IsEnum(userTypeEnum)
  userTypeId: USER_TYPE;

  @ApiProperty()
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Date of birth in the format YYYY-MM-DD',
  })
  @Matches(DATE_REGEX)
  @IsString()
  @IsOptional()
  dateOfBirth?: string;

  @ApiPropertyOptional()
  @IsPhoneNumber()
  @IsOptional()
  phone?: string;
}
