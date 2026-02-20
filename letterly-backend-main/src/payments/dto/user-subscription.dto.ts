import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SubscriptionStatus } from '../constants/subscription-status.enum';
import { BillingInterval } from '../constants/billing-interval.enum';

export class UserSubscriptionDto {
  @ApiProperty({
    description: 'Subscription ID',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'Subscription status',
    example: SubscriptionStatus.ACTIVE,
    enum: SubscriptionStatus,
  })
  status: SubscriptionStatus;

  @ApiProperty({
    description: 'Organization ID',
    example: 85,
  })
  organizationId: number;

  @ApiProperty({
    description: 'Organization name',
    example: 'Letterly',
  })
  organizationName: string;

  @ApiProperty({
    description: 'Subscription plan ID',
    example: 1,
  })
  subscriptionPlanId: number;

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
    description: 'Current billing period start date',
    example: '2025-01-01T00:00:00Z',
  })
  currentPeriodStart: Date;

  @ApiProperty({
    description: 'Current billing period end date',
    example: '2025-02-01T00:00:00Z',
  })
  currentPeriodEnd: Date;

  @ApiPropertyOptional({
    description: 'Stripe subscription ID',
    example: 'sub_1234567890',
    nullable: true,
  })
  stripeSubscriptionId?: string | null;

  @ApiProperty({
    description: 'Subscription creation date',
    example: '2025-01-01T00:00:00Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Subscription last update date',
    example: '2025-01-01T00:00:00Z',
  })
  updatedAt: Date;
}
