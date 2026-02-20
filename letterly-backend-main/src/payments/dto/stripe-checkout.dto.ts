import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsUrl } from 'class-validator';
import Stripe from 'stripe';

export class StripeCheckoutDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;

  @ApiProperty({ type: 'number' })
  @Expose()
  amount_total: number;

  @ApiProperty()
  @Expose()
  @IsUrl()
  url: string;

  @ApiProperty()
  @Expose()
  @IsUrl()
  status: Stripe.Checkout.Session.Status;
}

export class StripePaymentIntentDto {
  @ApiProperty()
  @Expose()
  client_secret: string;

  @ApiProperty()
  @Expose()
  paymentIntentId: string;
}
