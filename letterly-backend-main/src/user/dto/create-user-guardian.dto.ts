import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPhoneNumber,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class CreateUserGuardianDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  relationShipType: number;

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

  @ApiProperty()
  @IsString()
  address1: string;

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

  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  @Transform(({ obj, key }) => String(obj[key]) === 'true')
  primaryContactUser?: boolean = null;
}
