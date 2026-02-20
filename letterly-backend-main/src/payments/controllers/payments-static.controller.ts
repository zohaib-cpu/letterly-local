import {
  ClassSerializerInterceptor,
  Controller,
  Post,
  RawBodyRequest,
  Req,
  UseInterceptors,
} from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { StripeService } from 'src/payments/services/stripe.service';

@ApiTags('Payments Static')
@Controller('static/payments')
@UseInterceptors(ClassSerializerInterceptor)
export class PaymentsStaticController {
  constructor(private readonly stripeService: StripeService) {}

  @Post('webhooks/stripe')
  @ApiResponse({
    status: 200,
    description: 'Handle stripe webhooks',
  })
  async handleStripeWebhook(
    @Req() req: RawBodyRequest<Request>,
  ): Promise<void> {
    return this.stripeService.handleWebhook(req);
  }
}
