import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { StripeCheckoutDto } from 'src/payments/dto/stripe-checkout.dto';

@Expose()
export class UserPaymentDto {
  @Expose()
  @ApiProperty({ type: 'number' })
  public id: number;
}

@Expose()
export class UserPaymentCheckoutDto extends UserPaymentDto {
  @ApiProperty()
  @Expose()
  checkout: StripeCheckoutDto;
}
