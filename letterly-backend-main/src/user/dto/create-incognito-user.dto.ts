import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { USER_TYPE } from '../constants/user-type.constant';

export class CreateIncognitoUserDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  cognitoUsername: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  cognitoId: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  firstName: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  lastName: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsEmail()
  userEmail: string;

  @ApiProperty()
  @IsPhoneNumber()
  @IsOptional()
  userPhone?: string;

  @ApiProperty({ default: USER_TYPE.STUDENT })
  @IsInt()
  @IsOptional()
  userTypeId?: number;

  @ApiProperty({ required: false, nullable: true })
  @IsString()
  @IsOptional()
  googleUserId?: string;
}
