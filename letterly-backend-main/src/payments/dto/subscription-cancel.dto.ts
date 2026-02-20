import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { SubscriptionStatus } from '../constants/subscription-status.enum';

export class SubscriptionCancelDto {
  @ApiPropertyOptional({
    description:
      'If true, cancel at the end of the current billing period. If false, cancel immediately. Defaults to true.',
    example: true,
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  cancelAtPeriodEnd?: boolean;
}

export class SubscriptionCancelResponseDto {
  @ApiProperty({
    description: 'The ID of the cancelled subscription',
    example: 1,
  })
  subscriptionId: number;

  @ApiProperty({
    description: 'The Stripe subscription ID',
    example: 'sub_1234567890',
  })
  stripeSubscriptionId: string;

  @ApiProperty({
    description: 'Current subscription status',
    example: SubscriptionStatus.TRIALING,
    enum: SubscriptionStatus,
  })
  status: SubscriptionStatus;

  @ApiProperty({
    description: 'Whether the subscription will be cancelled at period end',
    example: true,
  })
  cancelAtPeriodEnd: boolean;

  @ApiProperty({
    description: 'When the subscription will end (if cancelAtPeriodEnd is true)',
    example: '2025-12-10T23:00:30Z',
    nullable: true,
  })
  cancelAt: string | null;

  @ApiProperty({
    description: 'Success message',
    example: 'Subscription cancelled successfully',
  })
  message: string;
}

