import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SubscriptionStatus } from '../constants/subscription-status.enum';
import { BillingInterval } from '../constants/billing-interval.enum';

export class AdminUserSubscriptionDto {
  @ApiProperty({
    description: 'Subscription ID',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'User ID',
    example: 804,
  })
  userId: number;

  @ApiProperty({
    description: 'User name',
    example: 'Jane Chen',
  })
  userName: string;

  @ApiProperty({
    description: 'User email',
    example: 'jane.chen@example.com',
  })
  userEmail: string;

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

  @ApiPropertyOptional({
    description: 'Stripe subscription ID',
    example: 'sub_1234567890',
    nullable: true,
  })
  stripeSubscriptionId?: string | null;

  @ApiPropertyOptional({
    description: 'Stripe Price ID from the subscription plan',
    example: 'price_1234567890',
    nullable: true,
  })
  stripePriceId?: string | null;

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

  @ApiProperty({
    description: 'Subscription last update date',
    example: '2025-01-01T00:00:00Z',
  })
  updatedAt: Date;

  @ApiPropertyOptional({
    description: 'Whether the subscription plan is soft-deleted',
    example: false,
    default: false,
  })
  planDeleted?: boolean;
}

