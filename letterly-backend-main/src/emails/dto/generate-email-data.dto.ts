import {
  IsNotEmpty,
  IsInt,
  IsString,
  IsEmail,
  IsOptional,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GenerateEmailDataDto {
  @ApiProperty({
    description: 'Unique identifier for the email',
    type: 'number',
  })
  @IsInt()
  @IsNotEmpty()
  id: number;

  @ApiProperty({ description: 'Email subject' })
  @IsString()
  @IsNotEmpty()
  subject: string;

  @ApiProperty({ description: 'Email body content' })
  @IsString()
  @IsNotEmpty()
  body: string;

  @ApiProperty({ description: 'Recipient email address' })
  @IsEmail()
  @IsNotEmpty()
  to: string;

  @ApiProperty({ description: 'Recipient name' })
  @IsString()
  @IsNotEmpty()
  toName: string;

  @ApiProperty({ description: 'Sender email address' })
  @IsEmail()
  @IsNotEmpty()
  from: string;

  @ApiProperty({ description: 'CC recipients', required: false })
  @IsEmail({}, { each: true })
  @IsOptional()
  cc?: string[];

  @ApiProperty({ description: 'BCC recipients', required: false })
  @IsEmail({}, { each: true })
  @IsOptional()
  bcc?: string[];
}
