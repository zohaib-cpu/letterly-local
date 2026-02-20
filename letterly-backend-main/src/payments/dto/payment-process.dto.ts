import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class PaymentProcessDto {
  @ApiProperty()
  @IsString()
  // @IsUrl()
  successUrl: string;

  @ApiProperty()
  @IsString()
  // @IsUrl()
  cancelUrl: string;
}
