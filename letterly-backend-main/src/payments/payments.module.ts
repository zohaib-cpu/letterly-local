import { forwardRef, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrganizationsModule } from 'src/organizations/organization.module';
import { PaymentsStaticController } from 'src/payments/controllers/payments-static.controller';
import { PromoCodesController } from 'src/payments/controllers/promo-codes.controller';
import { PromoCode } from 'src/payments/entities/promo-code.entity';
import { PaymentsService } from 'src/payments/services/payments.service';
import { PromoCodesService } from 'src/payments/services/promo-codes.service';
import { StripeService } from 'src/payments/services/stripe.service';
import { UserModule } from 'src/user/user.module';
import { PaymentProcessor } from './entities/payment-processor.entity';
import { SubscriptionPlan } from './entities/subscription-plan.entity';
import { UserSubscription } from '../user/entities/user-subscription.entity';
import { PaymentsController } from './controllers/payments.controller';
import { PaymentProcessorService } from './services/payment-processor.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PaymentProcessor,
      PromoCode,
      SubscriptionPlan,
      UserSubscription,
    ]),
    ConfigModule,
    forwardRef(() => UserModule),
    forwardRef(() => OrganizationsModule),
  ],
  providers: [
    PaymentsService,
    PromoCodesService,
    StripeService,
    PaymentProcessorService,
  ],
  controllers: [
    PaymentsStaticController,
    PaymentsController,
    PromoCodesController,
  ],
  exports: [StripeService, PaymentsService, PaymentProcessorService],
})
export class PaymentsModule {}
