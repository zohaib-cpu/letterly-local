import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { BillingInterval } from '../constants/billing-interval.enum';

export class SubscriptionPlanDto {
  @ApiProperty({
    description: 'Subscription plan ID',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'Organization ID',
    example: 85,
  })
  organizationId: number;

  @ApiProperty({
    description: 'Billing interval',
    example: BillingInterval.MONTH,
    enum: BillingInterval,
  })
  billingInterval: BillingInterval;

  @ApiProperty({
    description: 'Price in USD',
    example: 29.99,
  })
  priceUSD: number;

  @ApiProperty({
    description: 'Number of trial days',
    example: 7,
  })
  trialDays: number;

  @ApiProperty({
    description: 'Stripe Price ID',
    example: 'price_1234567890',
    nullable: true,
  })
  stripePriceId: string | null;

  @ApiProperty({
    description: 'Stripe Product ID',
    example: 'prod_1234567890',
    nullable: true,
  })
  stripeProductId: string | null;

  @ApiProperty({
    description: 'Whether the plan is active',
    example: true,
  })
  active: boolean;

  @ApiProperty({
    description: 'Plan creation date',
    example: '2025-01-01T00:00:00Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Plan last update date',
    example: '2025-01-01T00:00:00Z',
  })
  updatedAt: Date;

  @ApiPropertyOptional({
    description: 'Whether the plan is soft-deleted',
    example: false,
    default: false,
  })
  isDeleted?: boolean;

  @ApiPropertyOptional({
    description: 'Whether the plan has active subscriptions (only for deleted plans)',
    example: false,
    default: false,
  })
  hasActiveSubscriptions?: boolean;
}
