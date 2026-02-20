import {
  IsNotEmpty,
  IsBoolean,
  IsDate,
  IsString,
  IsInt,
  IsOptional,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEmailDto {
  @ApiProperty({ type: Number })
  @IsInt()
  @IsOptional()
  userId?: number;

  @ApiProperty({ type: String })
  @IsString()
  @IsOptional()
  emailAddress?: string;

  @ApiProperty({ type: Number })
  @IsInt()
  @IsOptional()
  createdByUserId: number;

  @ApiProperty({ type: Number })
  @IsNotEmpty()
  eventId: number;

  @ApiProperty({ type: Number })
  @IsInt()
  @IsOptional()
  emailTemplateId: number;

  @ApiProperty({ type: Number })
  @IsInt()
  @IsNotEmpty()
  emailStatusId: number;

  @ApiProperty({ type: Boolean, default: false })
  @IsBoolean()
  @IsNotEmpty()
  processed: boolean;

  @ApiProperty({ type: Date })
  @IsDate()
  @IsNotEmpty()
  processingDateTime: Date;

  @ApiProperty({ type: String })
  @IsString()
  @IsNotEmpty()
  distributionString: string;

  @ApiProperty({ type: String, required: false })
  @IsString()
  notificationString?: string;

  @ApiProperty({ type: Boolean, default: false })
  @IsBoolean()
  @IsNotEmpty()
  acknowledged: boolean;
}
