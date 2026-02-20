import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString } from 'class-validator';

export class SubscriptionCheckoutDto {
  @ApiProperty({
    description: 'The ID of the subscription plan to checkout',
    example: 1,
  })
  @IsNumber()
  subscriptionPlanId: number;

  @ApiProperty({
    description: 'URL to redirect to after successful checkout',
    example: 'http://localhost:3000/subscription/success',
  })
  @IsString()
  successUrl: string;

  @ApiProperty({
    description: 'URL to redirect to if checkout is cancelled',
    example: 'http://localhost:3000/subscription/cancel',
  })
  @IsString()
  cancelUrl: string;
}

export class SubscriptionCheckoutResponseDto {
  @ApiProperty({
    description: 'Stripe checkout session URL',
    example: 'https://checkout.stripe.com/pay/cs_test_...',
  })
  checkoutUrl: string;
}

