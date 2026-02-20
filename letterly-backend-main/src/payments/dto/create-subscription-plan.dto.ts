import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsPositive, Min } from 'class-validator';
import { BillingInterval } from '../constants/billing-interval.enum';

export class CreateSubscriptionPlanDto {
  @ApiProperty({
    description: 'Billing interval',
    example: BillingInterval.MONTH,
    enum: BillingInterval,
  })
  @IsEnum(BillingInterval)
  billingInterval: BillingInterval;

  @ApiProperty({
    description: 'Price in USD',
    example: 29.99,
    minimum: 0.01,
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @Min(0.01)
  priceUSD: number;
}

