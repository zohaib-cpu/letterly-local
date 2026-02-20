import { ApiProperty, PickType } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';
import { CreateIncognitoUserDto } from 'src/user/dto/create-incognito-user.dto';
import { USER_TYPE } from '../../../user/constants/user-type.constant';
import { DATE_REGEX } from '../../../common/constants/rules.constant';
import { Transform } from 'class-transformer';

export class SspCreateUserDto extends PickType(CreateIncognitoUserDto, [
  'firstName',
  'lastName',
  'userEmail',
  'userPhone',
]) {
  @ApiProperty({
    default: USER_TYPE.STUDENT,
    enum: [USER_TYPE.PARENT, USER_TYPE.STUDENT],
  })
  @IsInt()
  @IsNotEmpty()
  @IsEnum([USER_TYPE.PARENT, USER_TYPE.STUDENT])
  userTypeId: USER_TYPE;

  @ApiProperty({
    description: 'Date of birth in the format YYYY-MM-DD',
  })
  @Matches(DATE_REGEX)
  @IsString()
  @IsOptional()
  dateOfBirth?: string;

  @ApiProperty({
    description: 'The password of the user',
    example: 'password',
  })
  @IsNotEmpty()
  @IsString()
  password: string;

  @ApiProperty({
    description: 'The organization id',
    example: 1,
  })
  @IsInt()
  @IsNotEmpty()
  organizationId: number;

  @ApiProperty({
    description: 'Accept terms and conditions',
    example: false,
  })
  @IsBoolean()
  @Transform(({ obj, key }) => obj[key] === 'true')
  acceptTerms: boolean = false;
}
