import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan, IsNull, In } from 'typeorm';
import { UserReq } from '../../auth/types/user-req.type';
import { PageDto } from '../../common/dto/page.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UserPaymentAdminService } from '../../user/services/user-payment/user-payment-admin.service';
import { UserPaymentService } from '../../user/services/user-payment/user-payment.service';
import { AdminUpdatedPaymentDto } from '../dto/admin-updated-payment.dto';
import { PaymentFetchDto } from '../dto/payment-fetch.dto';
import { PaymentProcessIntentDto } from '../dto/payment-process-intent.dto';
import { SubscriptionPlanDto } from '../dto/subscription-plan.dto';
import { UserSubscriptionDto } from '../dto/user-subscription.dto';
import { AdminUserSubscriptionDto } from '../dto/admin-user-subscription.dto';
import { UpdateSubscriptionPlanPriceDto } from '../dto/update-subscription-plan-price.dto';
import { UpdateSubscriptionPlanActiveDto } from '../dto/update-subscription-plan-active.dto';
import { CreateSubscriptionPlanDto } from '../dto/create-subscription-plan.dto';
import { SubscriptionPlan } from '../entities/subscription-plan.entity';
import { UserSubscription } from '../../user/entities/user-subscription.entity';
import { StripeService } from './stripe.service';
import { SubscriptionStatus } from '../constants/subscription-status.enum';

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);

  constructor(
    @Inject(forwardRef(() => UserPaymentAdminService))
    private readonly userPaymentAdminService: UserPaymentAdminService,
    @Inject(forwardRef(() => UserPaymentService))
    private readonly userPaymentService: UserPaymentService,
    @InjectRepository(SubscriptionPlan)
    private readonly subscriptionPlanRepository: Repository<SubscriptionPlan>,
    @InjectRepository(UserSubscription)
    private readonly userSubscriptionRepository: Repository<UserSubscription>,
    @Inject(forwardRef(() => StripeService))
    private readonly stripeService: StripeService,
  ) {}

  async findAll(
    organization: OrganizationDto,
    paymentFetchDto: PaymentFetchDto,
  ): Promise<PageDto<AdminUpdatedPaymentDto>> {
    return await this.userPaymentAdminService.findAll(
      organization,
      paymentFetchDto,
    );
  }

  async createPaymentIntent(
    organization: OrganizationDto,
    user: UserReq,
    query: PaymentProcessIntentDto,
  ): Promise<{ client_secret: string; paymentIntentId: string }> {
    return await this.userPaymentService.processPaymentIntent(
      organization,
      user,
      query,
    );
  }

  async getMySubscriptions(
    organization: OrganizationDto,
    user: UserReq,
  ): Promise<UserSubscriptionDto[]> {
    const subscriptions = await this.userSubscriptionRepository
      .createQueryBuilder('us')
      .innerJoinAndSelect('us.organization', 'organization')
      .where('us.userId = :userId', { userId: user.id })
      .andWhere('us.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('us.deletedAt IS NULL')
      .andWhere('(us.status = :activeStatus OR us.status = :trialingStatus)', {
        activeStatus: SubscriptionStatus.ACTIVE,
        trialingStatus: SubscriptionStatus.TRIALING,
      })
      .andWhere('us.currentPeriodEnd > :now', { now: new Date() })
      .orderBy('us.createdAt', 'DESC')
      .getMany();

    // Fetch subscription plans separately with withDeleted to include soft-deleted plans
    // Student users should still see their subscriptions even if the plan was deleted
    const subscriptionPlanIds = subscriptions.map((sub) => sub.subscriptionPlanId);
    const plans = subscriptionPlanIds.length > 0
      ? await this.subscriptionPlanRepository.find({
          where: { id: In(subscriptionPlanIds) },
          withDeleted: true,
        })
      : [];

    const planMap = new Map(plans.map((plan) => [plan.id, plan]));

    return subscriptions.map((sub) => {
      const plan = planMap.get(sub.subscriptionPlanId);
      return {
        id: sub.id,
        status: sub.status,
        organizationId: sub.organizationId,
        organizationName: sub.organization.organizationName,
        subscriptionPlanId: sub.subscriptionPlanId,
        billingInterval: plan?.billingInterval || null,
        priceUSD: plan ? Number(plan.priceUSD) : 0,
        currentPeriodStart: sub.currentPeriodStart,
        currentPeriodEnd: sub.currentPeriodEnd,
        stripeSubscriptionId: sub.stripeSubscriptionId,
        createdAt: sub.createdAt,
        updatedAt: sub.updatedAt,
      };
    });
  }

  async getSubscriptionPlans(
    organization: OrganizationDto,
  ): Promise<SubscriptionPlanDto[]> {
    const plans = await this.subscriptionPlanRepository
      .createQueryBuilder('sp')
      .where('sp.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('sp.active = :active', { active: true })
      .andWhere('sp.deletedAt IS NULL')
      .orderBy('sp.billingInterval', 'ASC')
      .addOrderBy('sp.priceUSD', 'ASC')
      .getMany();

    return plans.map((plan) => ({
      id: plan.id,
      organizationId: plan.organizationId,
      billingInterval: plan.billingInterval,
      priceUSD: Number(plan.priceUSD),
      trialDays: plan.trialDays,
      stripePriceId: plan.stripePriceId,
      stripeProductId: plan.stripeProductId,
      active: plan.active,
      createdAt: plan.createdAt,
      updatedAt: plan.updatedAt,
    }));
  }

  async getAdminSubscriptionPlans(
    organization: OrganizationDto,
  ): Promise<SubscriptionPlanDto[]> {
    // Get all non-deleted plans
    const activePlans = await this.subscriptionPlanRepository
      .createQueryBuilder('sp')
      .where('sp.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('sp.deletedAt IS NULL')
      .orderBy('sp.billingInterval', 'ASC')
      .addOrderBy('sp.priceUSD', 'ASC')
      .getMany();

    // Get soft-deleted plans that have active subscriptions
    // Only include deleted plans that still have active subscriptions
    const deletedPlansWithSubscriptionsRaw =
      await this.subscriptionPlanRepository
        .createQueryBuilder('sp')
        .innerJoin('user_subscription', 'us', 'us.subscriptionPlanId = sp.id')
        .where('sp.organizationId = :organizationId', {
          organizationId: organization.id,
        })
        .andWhere('sp.deletedAt IS NOT NULL')
        .andWhere('us.deletedAt IS NULL')
        .andWhere('(us.status = :active OR us.status = :trialing)', {
          active: SubscriptionStatus.ACTIVE,
          trialing: SubscriptionStatus.TRIALING,
        })
        .withDeleted()
        .select('DISTINCT sp.id', 'id')
        .getRawMany();

    // Get the full plan entities for deleted plans with subscriptions
    const deletedPlanIds = deletedPlansWithSubscriptionsRaw.map((p) => p.id);
    const deletedPlans =
      deletedPlanIds.length > 0
        ? await this.subscriptionPlanRepository.find({
            where: { id: In(deletedPlanIds) },
            withDeleted: true,
            order: {
              billingInterval: 'ASC',
              priceUSD: 'ASC',
            },
          })
        : [];

    // Combine active plans and deleted plans with subscriptions
    const allPlans = [...activePlans, ...deletedPlans];

    return allPlans.map((plan) => ({
      id: plan.id,
      organizationId: plan.organizationId,
      billingInterval: plan.billingInterval,
      priceUSD: Number(plan.priceUSD),
      trialDays: plan.trialDays,
      stripePriceId: plan.stripePriceId,
      stripeProductId: plan.stripeProductId,
      active: plan.active,
      isDeleted: plan.deletedAt !== null,
      hasActiveSubscriptions: plan.deletedAt !== null, // If it's in results, it has active subscriptions
      createdAt: plan.createdAt,
      updatedAt: plan.updatedAt,
    }));
  }

  async getAdminUserSubscriptions(
    organization: OrganizationDto,
  ): Promise<AdminUserSubscriptionDto[]> {
    const subscriptions = await this.userSubscriptionRepository
      .createQueryBuilder('us')
      .innerJoinAndSelect('us.user', 'user')
      .leftJoinAndSelect('user.userEmail', 'userEmail')
      .where('us.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('us.deletedAt IS NULL')
      .orderBy('us.updatedAt', 'DESC')
      .getMany();

    // Fetch subscription plans separately with withDeleted to include soft-deleted plans
    const subscriptionPlanIds = subscriptions.map((sub) => sub.subscriptionPlanId);
    const plans = subscriptionPlanIds.length > 0
      ? await this.subscriptionPlanRepository.find({
          where: { id: In(subscriptionPlanIds) },
          withDeleted: true,
        })
      : [];

    const planMap = new Map(plans.map((plan) => [plan.id, plan]));

    return subscriptions.map((sub) => {
      const plan = planMap.get(sub.subscriptionPlanId);
      return {
        id: sub.id,
        userId: sub.userId,
        userName: sub.user.fullUserName || `${sub.user.firstName} ${sub.user.lastName}`,
        userEmail: sub.user.userEmail?.email || '',
        status: sub.status,
        organizationId: sub.organizationId,
        subscriptionPlanId: sub.subscriptionPlanId,
        billingInterval: plan?.billingInterval || null,
        stripeSubscriptionId: sub.stripeSubscriptionId,
        stripePriceId: plan?.stripePriceId || null,
        currentPeriodStart: sub.currentPeriodStart,
        currentPeriodEnd: sub.currentPeriodEnd,
        updatedAt: sub.updatedAt,
        planDeleted: plan?.deletedAt !== null && plan?.deletedAt !== undefined,
      };
    });
  }

  async updateSubscriptionPlanPrice(
    organization: OrganizationDto,
    subscriptionPlanId: number,
    updateDto: UpdateSubscriptionPlanPriceDto,
  ): Promise<SubscriptionPlanDto> {
    // Find the subscription plan
    const plan = await this.subscriptionPlanRepository.findOne({
      where: {
        id: subscriptionPlanId,
        organizationId: organization.id,
        deletedAt: IsNull(),
      },
    });

    if (!plan) {
      throw new NotFoundException(
        `Subscription plan with ID "${subscriptionPlanId}" not found`,
      );
    }

    if (!plan.stripePriceId) {
      throw new BadRequestException(
        'Subscription plan does not have a Stripe Price ID configured',
      );
    }

    // Check if price actually changed - if not, return early (no-op)
    if (Number(plan.priceUSD) === updateDto.priceUSD) {
      return {
        id: plan.id,
        organizationId: plan.organizationId,
        billingInterval: plan.billingInterval,
        priceUSD: Number(plan.priceUSD),
        trialDays: plan.trialDays,
        stripePriceId: plan.stripePriceId,
        stripeProductId: plan.stripeProductId,
        active: plan.active,
        createdAt: plan.createdAt,
        updatedAt: plan.updatedAt,
      };
    }

    // Create new Stripe Price and update all existing subscriptions
    const updatedPlan = await this.stripeService.updateSubscriptionPlanPrice(
      organization,
      plan,
      updateDto.priceUSD,
    );

    return {
      id: updatedPlan.id,
      organizationId: updatedPlan.organizationId,
      billingInterval: updatedPlan.billingInterval,
      priceUSD: Number(updatedPlan.priceUSD),
      trialDays: updatedPlan.trialDays,
      stripePriceId: updatedPlan.stripePriceId,
      stripeProductId: updatedPlan.stripeProductId,
      active: updatedPlan.active,
      createdAt: updatedPlan.createdAt,
      updatedAt: updatedPlan.updatedAt,
    };
  }

  async updateSubscriptionPlanActive(
    organization: OrganizationDto,
    subscriptionPlanId: number,
    updateDto: UpdateSubscriptionPlanActiveDto,
  ): Promise<SubscriptionPlanDto> {
    // Find the subscription plan
    const plan = await this.subscriptionPlanRepository.findOne({
      where: {
        id: subscriptionPlanId,
        organizationId: organization.id,
        deletedAt: IsNull(),
      },
    });

    if (!plan) {
      throw new NotFoundException(
        `Subscription plan with ID "${subscriptionPlanId}" not found`,
      );
    }

    // Check if active status actually changed - if not, return early (no-op)
    if (plan.active === updateDto.active) {
      return {
        id: plan.id,
        organizationId: plan.organizationId,
        billingInterval: plan.billingInterval,
        priceUSD: Number(plan.priceUSD),
        trialDays: plan.trialDays,
        stripePriceId: plan.stripePriceId,
        stripeProductId: plan.stripeProductId,
        active: plan.active,
        createdAt: plan.createdAt,
        updatedAt: plan.updatedAt,
      };
    }

    // Update the active status
    plan.active = updateDto.active;
    const updatedPlan = await this.subscriptionPlanRepository.save(plan);

    this.logger.log(
      `Updated subscription plan ${plan.id} active status to ${updateDto.active} for organization ${organization.id}`,
    );

    return {
      id: updatedPlan.id,
      organizationId: updatedPlan.organizationId,
      billingInterval: updatedPlan.billingInterval,
      priceUSD: Number(updatedPlan.priceUSD),
      trialDays: updatedPlan.trialDays,
      stripePriceId: updatedPlan.stripePriceId,
      stripeProductId: updatedPlan.stripeProductId,
      active: updatedPlan.active,
      createdAt: updatedPlan.createdAt,
      updatedAt: updatedPlan.updatedAt,
    };
  }

  async createSubscriptionPlan(
    organization: OrganizationDto,
    createDto: CreateSubscriptionPlanDto,
  ): Promise<SubscriptionPlanDto> {
    // Check if a plan with this billing interval already exists
    const planExists = await this.subscriptionPlanRepository.exists({
      where: {
        organizationId: organization.id,
        billingInterval: createDto.billingInterval,
        deletedAt: IsNull(),
      },
    });

    if (planExists) {
      throw new BadRequestException(
        `A ${createDto.billingInterval}ly subscription plan already exists for this organization`,
      );
    }

    // Get or create Stripe Product for this organization
    const productId = await this.stripeService.getOrCreateOrganizationProduct(
      organization,
    );

    // Create Stripe Price
    const priceId = await this.stripeService.createSubscriptionPlanPrice(
      organization,
      productId,
      createDto.billingInterval,
      createDto.priceUSD,
    );

    // Create subscription plan in database
    const newPlan = this.subscriptionPlanRepository.create({
      organizationId: organization.id,
      billingInterval: createDto.billingInterval,
      priceUSD: createDto.priceUSD,
      stripePriceId: priceId,
      stripeProductId: productId,
      trialDays: 0, // No trial period
      active: true,
    });

    const savedPlan = await this.subscriptionPlanRepository.save(newPlan);

    return {
      id: savedPlan.id,
      organizationId: savedPlan.organizationId,
      billingInterval: savedPlan.billingInterval,
      priceUSD: Number(savedPlan.priceUSD),
      trialDays: savedPlan.trialDays,
      stripePriceId: savedPlan.stripePriceId,
      stripeProductId: savedPlan.stripeProductId,
      active: savedPlan.active,
      createdAt: savedPlan.createdAt,
      updatedAt: savedPlan.updatedAt,
    };
  }


  async deleteSubscriptionPlan(
    organization: OrganizationDto,
    subscriptionPlanId: number,
  ): Promise<{ message: string }> {
    // Find the plan
    const plan = await this.subscriptionPlanRepository.findOne({
      where: {
        id: subscriptionPlanId,
        organizationId: organization.id,
        deletedAt: IsNull(),
      },
    });

    if (!plan) {
      throw new NotFoundException(
        `Subscription plan with ID "${subscriptionPlanId}" not found`,
      );
    }

    // Check for active subscriptions
    const activeSubscriptions = await this.userSubscriptionRepository.count({
      where: {
        subscriptionPlanId: plan.id,
        deletedAt: IsNull(),
        status: In([SubscriptionStatus.ACTIVE, SubscriptionStatus.TRIALING]),
      },
    });

    // Soft delete the plan
    plan.deletedAt = new Date();
    await this.subscriptionPlanRepository.save(plan);

    if (activeSubscriptions > 0) {
      // Plan has active subscriptions - keep Stripe Price active
      this.logger.log(
        `Soft-deleted subscription plan ${plan.id} for organization ${organization.id}. ${activeSubscriptions} active subscription(s) remain. Stripe Price kept active.`,
      );
      return {
        message: `Subscription plan deleted. ${activeSubscriptions} active subscription(s) are still using this plan.`,
      };
    } else {
      // No active subscriptions - archive Stripe Price
      if (plan.stripePriceId) {
        await this.stripeService.archiveSubscriptionPlanPrice(
          organization,
          plan.stripePriceId,
        );
        this.logger.log(
          `Soft-deleted subscription plan ${plan.id} and archived Stripe Price ${plan.stripePriceId} for organization ${organization.id}. No active subscriptions.`,
        );
      }
      return {
        message: 'Subscription plan deleted successfully.',
      };
    }
  }
}
