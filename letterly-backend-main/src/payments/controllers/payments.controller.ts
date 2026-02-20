import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { UserReq } from '../../auth/types/user-req.type';
import { ApiPaginatedResponse } from '../../common/decorators/api-paginated-response.decorator';
import { PageDto } from '../../common/dto/page.dto';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { User, UseUser } from '../../user/decorators/user.decorator';
import { AdminUpdatedPaymentDto } from '../dto/admin-updated-payment.dto';
import { AdminUserSubscriptionDto } from '../dto/admin-user-subscription.dto';
import { PaymentFetchDto } from '../dto/payment-fetch.dto';
import { PaymentProcessIntentDto } from '../dto/payment-process-intent.dto';
import { StripePaymentIntentDto } from '../dto/stripe-checkout.dto';
import {
  SubscriptionCheckoutDto,
  SubscriptionCheckoutResponseDto,
} from '../dto/subscription-checkout.dto';
import {
  SubscriptionCancelDto,
  SubscriptionCancelResponseDto,
} from '../dto/subscription-cancel.dto';
import { SubscriptionPlanDto } from '../dto/subscription-plan.dto';
import { UpdateSubscriptionPlanPriceDto } from '../dto/update-subscription-plan-price.dto';
import { UpdateSubscriptionPlanActiveDto } from '../dto/update-subscription-plan-active.dto';
import { CreateSubscriptionPlanDto } from '../dto/create-subscription-plan.dto';
import { UserSubscriptionDto } from '../dto/user-subscription.dto';
import { PaymentsService } from '../services/payments.service';
import { StripeService } from '../services/stripe.service';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Payments')
@Controller('payments')
@UseGuards(JwtGuard)
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class PaymentsController {
  constructor(
    private readonly paymentsService: PaymentsService,
    private readonly stripeService: StripeService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all payments' })
  @ApiPaginatedResponse(AdminUpdatedPaymentDto)
  @UseGuards(RolesGuard)
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  async findAll(
    @Organization() organization: OrganizationDto,
    @Query() pageOptionsDto: PaymentFetchDto,
  ): Promise<PageDto<AdminUpdatedPaymentDto>> {
    return await this.paymentsService.findAll(organization, pageOptionsDto);
  }

  @Post('intent')
  @UserType([USER_TYPE.PARENT, USER_TYPE.STUDENT])
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Create Stripe PaymentIntent for Elements' })
  async createPaymentIntent(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Body() body: PaymentProcessIntentDto,
  ): Promise<StripePaymentIntentDto> {
    const result = await this.paymentsService.createPaymentIntent(
      organization,
      user,
      body,
    );
    return {
      client_secret: result.client_secret,
      paymentIntentId: result.paymentIntentId,
    };
  }

  @Post('subscriptions/checkout')
  @UserType([USER_TYPE.PARENT, USER_TYPE.STUDENT])
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Create Stripe subscription checkout session' })
  async createSubscriptionCheckout(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Body() body: SubscriptionCheckoutDto,
  ): Promise<SubscriptionCheckoutResponseDto> {
    const checkoutSession =
      await this.stripeService.createSubscriptionCheckoutSession(
        organization,
        user,
        body.subscriptionPlanId,
        {
          successUrl: body.successUrl,
          cancelUrl: body.cancelUrl,
        },
      );

    return { checkoutUrl: checkoutSession.url };
  }

  @Delete('subscriptions/plans/:id')
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @UseGuards(RolesGuard)
  @ApiOperation({
    summary: 'Delete a subscription plan',
    description:
      'Deletes a subscription plan. If it has active subscriptions, keeps the Stripe Price active. If no active subscriptions, archives the Stripe Price.',
  })
  async deleteSubscriptionPlan(
    @Organization() organization: OrganizationDto,
    @Param('id', ParseIntPipe) subscriptionPlanId: number,
  ): Promise<{ message: string }> {
    return await this.paymentsService.deleteSubscriptionPlan(
      organization,
      subscriptionPlanId,
    );
  }

  @Delete('subscriptions/:subscriptionId')
  @UserType([USER_TYPE.PARENT, USER_TYPE.STUDENT])
  @UseGuards(RolesGuard)
  @ApiOperation({
    summary: 'Cancel a subscription',
    description:
      'Cancel a subscription. Can cancel immediately or at the end of the billing period.',
  })
  async cancelSubscription(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Param('subscriptionId', ParseIntPipe) subscriptionId: number,
    @Body() body: SubscriptionCancelDto,
  ): Promise<SubscriptionCancelResponseDto> {
    const result = await this.stripeService.cancelSubscription(
      organization,
      user,
      subscriptionId,
      body.cancelAtPeriodEnd ?? true,
    );

    return {
      ...result,
      cancelAt: result.cancelAt?.toISOString() || null,
      message: body.cancelAtPeriodEnd === false
        ? 'Subscription cancelled immediately'
        : 'Subscription will be cancelled at the end of the billing period',
    };
  }

  @Delete('subscriptions/trial/:subscriptionId')
  @UserType([USER_TYPE.PARENT, USER_TYPE.STUDENT])
  @UseGuards(RolesGuard)
  @ApiOperation({
    summary: 'Cancel a trial subscription',
    description:
      'Cancel a subscription that is currently in trial period. This will cancel immediately, ending the trial.',
  })
  async cancelTrialSubscription(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Param('subscriptionId', ParseIntPipe) subscriptionId: number,
  ): Promise<SubscriptionCancelResponseDto> {
    const result = await this.stripeService.cancelSubscription(
      organization,
      user,
      subscriptionId,
      false, // Always cancel immediately for trial cancellations
    );

    return {
      ...result,
      cancelAt: result.cancelAt?.toISOString() || null,
      message: 'Trial subscription cancelled immediately',
    };
  }

  @Get('subscriptions/my-subscriptions')
  @UserType([USER_TYPE.PARENT, USER_TYPE.STUDENT])
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Get current user\'s subscriptions' })
  async getMySubscriptions(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
  ): Promise<UserSubscriptionDto[]> {
    return await this.paymentsService.getMySubscriptions(organization, user);
  }

  @Post('subscriptions/plans')
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @UseGuards(RolesGuard)
  @ApiOperation({
    summary: 'Create a new subscription plan',
    description:
      'Creates a new subscription plan for the organization. If no plans exist, creates a new Stripe Product. If a plan exists, uses the existing Product.',
  })
  async createSubscriptionPlan(
    @Organization() organization: OrganizationDto,
    @Body() createDto: CreateSubscriptionPlanDto,
  ): Promise<SubscriptionPlanDto> {
    return await this.paymentsService.createSubscriptionPlan(
      organization,
      createDto,
    );
  }

  @Patch('subscriptions/plans/:id/price')
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @UseGuards(RolesGuard)
  @ApiOperation({
    summary: 'Update subscription plan price',
    description:
      'Updates the price of a subscription plan. Creates a new Stripe Price and updates all existing subscriptions to use it. The new price takes effect at the next billing cycle for existing subscribers.',
  })
  async updateSubscriptionPlanPrice(
    @Organization() organization: OrganizationDto,
    @Param('id', ParseIntPipe) subscriptionPlanId: number,
    @Body() updateDto: UpdateSubscriptionPlanPriceDto,
  ): Promise<SubscriptionPlanDto> {
    return await this.paymentsService.updateSubscriptionPlanPrice(
      organization,
      subscriptionPlanId,
      updateDto,
    );
  }

  @Patch('subscriptions/plans/:id/active')
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @UseGuards(RolesGuard)
  @ApiOperation({
    summary: 'Update subscription plan active status',
    description:
      'Updates whether a subscription plan is active or inactive. Inactive plans cannot be selected for new subscriptions.',
  })
  async updateSubscriptionPlanActive(
    @Organization() organization: OrganizationDto,
    @Param('id', ParseIntPipe) subscriptionPlanId: number,
    @Body() updateDto: UpdateSubscriptionPlanActiveDto,
  ): Promise<SubscriptionPlanDto> {
    return await this.paymentsService.updateSubscriptionPlanActive(
      organization,
      subscriptionPlanId,
      updateDto,
    );
  }

  @Get('subscriptions/plans')
  @UserType([USER_TYPE.PARENT, USER_TYPE.STUDENT])
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Get available subscription plans for organization' })
  async getSubscriptionPlans(
    @Organization() organization: OrganizationDto,
  ): Promise<SubscriptionPlanDto[]> {
    return await this.paymentsService.getSubscriptionPlans(organization);
  }

  @Get('subscriptions/plans/admin')
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @UseGuards(RolesGuard)
  @ApiOperation({
    summary: 'Get all subscription plans for organization (admin)',
    description: 'Returns all subscription plans including inactive ones and soft-deleted plans with active subscriptions',
  })
  async getAdminSubscriptionPlans(
    @Organization() organization: OrganizationDto,
  ): Promise<SubscriptionPlanDto[]> {
return await this.paymentsService.getAdminSubscriptionPlans(organization);
  }


  @Get('subscriptions/users/admin')
  @UserType([
    USER_TYPE.ADMINISTRATOR,
    USER_TYPE.SUPER_ADMINISTRATOR,
    USER_TYPE.LETTERLY_ADMINISTRATOR,
  ])
  @UseGuards(RolesGuard)
  @ApiOperation({
    summary: 'Get all user subscriptions for organization (admin)',
    description: 'Returns all user subscriptions with user information',
  })
  async getAdminUserSubscriptions(
    @Organization() organization: OrganizationDto,
  ): Promise<AdminUserSubscriptionDto[]> {
    return await this.paymentsService.getAdminUserSubscriptions(organization);
  }
}
