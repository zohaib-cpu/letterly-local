import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserLinkDto {
  @ApiProperty({ type: 'number' })
  @IsNotEmpty()
  @IsInt()
  fromId: number;

  @ApiProperty({ type: 'number' })
  @IsNotEmpty()
  @IsInt()
  toId: number;

  @ApiProperty({ type: 'number' })
  @IsNotEmpty()
  @IsInt()
  userLinkType: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  userLinkObjectType: string;

  @ApiProperty({ type: 'number' })
  @IsOptional()
  @IsInt()
  userLinkStatus: number;

  @ApiProperty()
  @IsDateString()
  @IsOptional()
  expirationDate?: string;
}
