import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class PaymentProcessIntentDto {
  @ApiProperty()
  @IsString()
  returnUrl: string;

  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  studentId?: number;
}
