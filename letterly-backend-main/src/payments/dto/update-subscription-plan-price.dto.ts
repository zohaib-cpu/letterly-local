import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, Min } from 'class-validator';

export class UpdateSubscriptionPlanPriceDto {
  @ApiProperty({
    description: 'New price in USD',
    example: 15.99,
    minimum: 0.01,
  })
  @IsNumber()
  @Min(0.01)
  priceUSD: number;
}

