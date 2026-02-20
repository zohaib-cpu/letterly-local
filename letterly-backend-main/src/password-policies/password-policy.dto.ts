import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';
import { UserTypeDto } from '../user/dto/user-type.dto';

export class PasswordPolicyDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  @IsNumber()
  public id: number;

  @Expose()
  @ApiProperty()
  @IsString()
  public name: string;

  @Expose()
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  public description?: string;

  @Expose()
  @ApiProperty()
  @Type(() => UserTypeDto)
  public userType: UserTypeDto;

  @Expose()
  @ApiProperty({ type: 'number' })
  @IsNumber()
  public userTypeId: number;

  @Expose()
  @ApiProperty({ default: 8, type: 'number' })
  @IsNumber()
  public minLength: number;

  @Expose()
  @ApiProperty({ default: 128, type: 'number' })
  @IsNumber()
  public maxLength: number;

  @Expose()
  @ApiProperty({ default: 1, type: 'number' })
  @IsNumber()
  public minLowerCase: number;

  @Expose()
  @ApiProperty({ default: 1, type: 'number' })
  @IsNumber()
  public minUpperCase: number;

  @Expose()
  @ApiPropertyOptional({ type: 'number' })
  @IsNumber()
  @IsOptional()
  public minNumbers: number;

  @Expose()
  @ApiPropertyOptional({ type: 'number' })
  @IsNumber()
  @IsOptional()
  public minSpecialCharacters: number;
}
