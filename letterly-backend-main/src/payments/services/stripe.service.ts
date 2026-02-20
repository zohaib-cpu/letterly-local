import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  Logger,
  RawBodyRequest,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, In, IsNull, Not, Repository } from 'typeorm';
import { UserReq } from 'src/auth/types/user-req.type';
import { UserSubscription } from '../../user/entities/user-subscription.entity';
import { PaymentProcessDto } from 'src/payments/dto/payment-process.dto';
import { UserCourseDto } from 'src/user/dto/user-course.dto';
import { UserPaymentService } from 'src/user/services/user-payment/user-payment.service';
import Stripe from 'stripe';
import { getStaticUserId } from '../../helpers/user';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserDto } from '../../user/dto/user.dto';
import { decrypt } from '../../util/encryption.util';
import { PaymentProcessIntentDto } from '../dto/payment-process-intent.dto';
import { PaymentProcessorService } from './payment-processor.service';
import { SubscriptionPlan } from '../entities/subscription-plan.entity';
import { BillingInterval } from '../constants/billing-interval.enum';
import { SubscriptionStatus } from '../constants/subscription-status.enum';

type StripeConfig = {
  apiKey: string;
  webhookSecret: string;
};

@Injectable()
export class StripeService {
  private readonly logger = new Logger('STRIPE');

  constructor(
    private readonly configService: ConfigService,
    @Inject(forwardRef(() => UserPaymentService))
    private readonly userPaymentService: UserPaymentService,
    private readonly paymentProcessorService: PaymentProcessorService,
    @InjectDataSource()
    private readonly dataSource: DataSource,
    @InjectRepository(SubscriptionPlan)
    private readonly subscriptionPlanRepository: Repository<SubscriptionPlan>,
    @InjectRepository(UserSubscription)
    private readonly userSubscriptionRepository: Repository<UserSubscription>,
  ) {
    this.logger.log('Stripe init');
  }

  async getInstance(
    organizationId: number,
  ): Promise<{ instance: Stripe; config: StripeConfig }> {
    const paymentProcessor =
      await this.paymentProcessorService.findPaymentProcessor(organizationId);

    if (!paymentProcessor.secretKey || paymentProcessor.secretKey.trim() === '') {
      throw new BadRequestException(
        'Stripe secret key is not configured for this organization. Please contact support.',
      );
    }

    // Webhook secret is optional - not required for all operations (e.g., price updates)

    let decryptedSecretKey: string;
    let decryptedWebhookSecret: string | null = null;

    const secretKeyToDecrypt = paymentProcessor.secretKey.trim();
    const parts = secretKeyToDecrypt.split(':');

    // Validate format before attempting decryption
    if (parts.length !== 2) {
      this.logger.error(
        `Invalid secret key format for organization ${organizationId}. Expected format: "iv:encrypted", got ${parts.length} parts`,
      );
      throw new BadRequestException(
        'Invalid payment processor configuration. Please contact support to reconfigure the payment processor.',
      );
    }

    try {
      decryptedSecretKey = decrypt(secretKeyToDecrypt);
    } catch (error: any) {
      this.logger.error(
        `Failed to decrypt Stripe secret key for organization ${organizationId}: ${error.message}`,
      );
      this.logger.error(
        `Secret key format check - IV length: ${parts[0]?.length || 0}, Encrypted length: ${parts[1]?.length || 0}`,
      );
      this.logger.error(
        `IV is hex: ${parts[0] ? /^[0-9a-f]+$/i.test(parts[0]) : false}, Encrypted is hex: ${parts[1] ? /^[0-9a-f]+$/i.test(parts[1]) : false}`,
      );
      this.logger.error(
        `Encryption key issue detected. The data format is correct but decryption fails. This usually means the encryption key used to encrypt doesn't match the key used to decrypt.`,
      );
      throw new BadRequestException(
        'Invalid Stripe secret key format. The encryption key may not match. Please contact support to reconfigure the payment processor.',
      );
    }

    // Webhook secret is optional - only decrypt if present and valid
    // Some operations (like price updates) don't require webhook secret
    if (paymentProcessor.webhookSecret && paymentProcessor.webhookSecret.trim() !== '') {
      try {
        decryptedWebhookSecret = decrypt(paymentProcessor.webhookSecret);
      } catch (error) {
        this.logger.warn(
          `Failed to decrypt Stripe webhook secret for organization ${organizationId}: ${error.message}. Continuing without webhook secret.`,
        );
        // Don't throw error - webhook secret is not required for all operations
        decryptedWebhookSecret = null;
      }
    }

    return {
      instance: new Stripe(decryptedSecretKey, {
        apiVersion: '2024-10-28.acacia',
      }),
      config: {
        apiKey: decryptedSecretKey,
        webhookSecret: decryptedWebhookSecret || '',
      },
    };
  }

  async cancelSubscription(
    organization: OrganizationDto,
    user: UserReq,
    subscriptionId: number,
    cancelAtPeriodEnd: boolean = true,
  ): Promise<{
    subscriptionId: number;
    stripeSubscriptionId: string;
    status: SubscriptionStatus;
    cancelAtPeriodEnd: boolean;
    cancelAt: Date | null;
  }> {
    this.logger.log(
      `Cancelling subscription ${subscriptionId} for user ${user.id}`,
    );

    // Get subscription from database
    const userSubscription = await this.dataSource
      .getRepository(UserSubscription)
      .findOne({
        where: {
          id: subscriptionId,
          userId: user.id,
        },
      });

    if (!userSubscription) {
      throw new BadRequestException(
        'Subscription not found or does not belong to user',
      );
    }

    // Verify subscription belongs to the organization
    if (userSubscription.organizationId !== organization.id) {
      throw new BadRequestException(
        'Subscription does not belong to this organization',
      );
    }

    if (!userSubscription.stripeSubscriptionId) {
      throw new BadRequestException(
        'Subscription does not have a Stripe subscription ID',
      );
    }

    const { instance } = await this.getInstance(organization.id || 1);

    try {
      let stripeSubscription: Stripe.Subscription;

      if (cancelAtPeriodEnd) {
        // Schedule cancellation at period end
        stripeSubscription = await instance.subscriptions.update(
          userSubscription.stripeSubscriptionId,
          {
            cancel_at_period_end: true,
          },
        );
        this.logger.log(
          `Subscription ${subscriptionId} scheduled to cancel at period end`,
        );
      } else {
        // Cancel immediately
        stripeSubscription = await instance.subscriptions.cancel(
          userSubscription.stripeSubscriptionId,
        );
        // Update database immediately
        userSubscription.status = SubscriptionStatus.CANCELLED;
        userSubscription.deletedAt = new Date();
        this.logger.log(`Subscription ${subscriptionId} cancelled immediately`);
      }

      // Update period dates (only if they exist and are valid)
      if (
        stripeSubscription.current_period_start &&
        typeof stripeSubscription.current_period_start === 'number' &&
        !isNaN(stripeSubscription.current_period_start)
      ) {
        userSubscription.currentPeriodStart = new Date(
          stripeSubscription.current_period_start * 1000,
        );
      } else {
        userSubscription.currentPeriodStart = null;
      }
      
      if (
        stripeSubscription.current_period_end &&
        typeof stripeSubscription.current_period_end === 'number' &&
        !isNaN(stripeSubscription.current_period_end)
      ) {
        userSubscription.currentPeriodEnd = new Date(
          stripeSubscription.current_period_end * 1000,
        );
      } else {
        userSubscription.currentPeriodEnd = null;
      }

      await this.dataSource
        .getRepository(UserSubscription)
        .save(userSubscription);

      this.logger.log(
        `Subscription ${subscriptionId} cancelled. cancelAtPeriodEnd: ${cancelAtPeriodEnd}`,
      );

      // Check if we need to archive the Stripe Price for soft-deleted plan
      await this.checkAndArchivePriceIfNeeded(
        organization,
        userSubscription.subscriptionPlanId,
      );

      return {
        subscriptionId: userSubscription.id,
        stripeSubscriptionId: userSubscription.stripeSubscriptionId,
        status: userSubscription.status,
        cancelAtPeriodEnd: stripeSubscription.cancel_at_period_end || false,
        cancelAt: stripeSubscription.cancel_at
          ? new Date(stripeSubscription.cancel_at * 1000)
          : null,
      };
    } catch (error) {
      this.logger.error(
        `Error cancelling subscription: ${error.message}`,
        error.stack,
      );
      if (error.type === 'StripeInvalidRequestError') {
        throw new BadRequestException(
          `Invalid Stripe request: ${error.message}`,
        );
      }
      throw error;
    }
  }

  /**
   * Calculate placeholder period end date based on billing interval
   */
  private calculatePlaceholderPeriodEnd(
    startDate: Date,
    billingInterval: BillingInterval,
  ): Date {
    const endDate = new Date(startDate);
    if (billingInterval === BillingInterval.MONTH) {
      endDate.setMonth(endDate.getMonth() + 1);
    } else {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }
    return endDate;
  }

  async createSubscriptionCheckoutSession(
    organization: OrganizationDto,
    user: UserReq,
    subscriptionPlanId: number,
    query: PaymentProcessDto,
  ): Promise<Stripe.Response<Stripe.Checkout.Session>> {
    this.logger.log('Creating subscription checkout session');

    // Get subscription plan from database
    const subscriptionPlan = await this.subscriptionPlanRepository
      .createQueryBuilder('sp')
      .where('sp.id = :subscriptionPlanId', { subscriptionPlanId })
      .andWhere('sp.active = :active', { active: true })
      .andWhere('sp.deletedAt IS NULL')
      .getOne();

    if (!subscriptionPlan) {
      throw new BadRequestException('Subscription plan not found or inactive');
    }

    if (!subscriptionPlan.stripePriceId) {
      throw new BadRequestException(
        'Subscription plan does not have a Stripe Price ID configured',
      );
    }

    // Step 1: Check for existing incomplete subscriptions
    // We only reuse 'incomplete' subscriptions, NOT 'incomplete_expired' ones
    // because expired subscriptions are terminal and cannot be reactivated
    const existingIncomplete = await this.userSubscriptionRepository.findOne({
      where: {
        userId: user.id,
        organizationId: organization.id,
        status: SubscriptionStatus.INCOMPLETE, // Only check for incomplete, not incomplete_expired
      },
    });

    // Check for expired subscriptions - we'll soft-delete them before creating new one
    const existingExpired = await this.userSubscriptionRepository.findOne({
      where: {
        userId: user.id,
        organizationId: organization.id,
        status: SubscriptionStatus.INCOMPLETE_EXPIRED,
      },
    });

    let subscriptionRecord: UserSubscription;

    if (existingExpired) {
      // Soft-delete expired subscription - it's terminal and cannot be reused
      // User needs to create a new subscription
      this.logger.log(
        `Found expired incomplete subscription (ID: ${existingExpired.id}), soft-deleting it. Stripe subscription ${existingExpired.stripeSubscriptionId || 'N/A'} is terminal and cannot be reactivated.`,
      );
      existingExpired.deletedAt = new Date();
      await this.userSubscriptionRepository.save(existingExpired);
      // Continue to create a new subscription record below
    }

    if (existingIncomplete) {
      // Reuse existing incomplete subscription (not expired)
      this.logger.log(
        `Found existing incomplete subscription (ID: ${existingIncomplete.id}), reusing it`,
      );
      subscriptionRecord = existingIncomplete;
      // Update the plan ID in case user selected a different plan
      subscriptionRecord.subscriptionPlanId = subscriptionPlanId;
      // Update placeholder dates
      const now = new Date();
      subscriptionRecord.currentPeriodStart = now;
      subscriptionRecord.currentPeriodEnd = this.calculatePlaceholderPeriodEnd(
        now,
        subscriptionPlan.billingInterval,
      );
      await this.userSubscriptionRepository.save(subscriptionRecord);
    } else {
      // Step 2: Create new subscription record with "incomplete" status
      const now = new Date();
      const periodEnd = this.calculatePlaceholderPeriodEnd(
        now,
        subscriptionPlan.billingInterval,
      );

      subscriptionRecord = this.userSubscriptionRepository.create({
        userId: user.id,
        organizationId: organization.id,
        subscriptionPlanId: subscriptionPlanId,
        status: SubscriptionStatus.INCOMPLETE,
        currentPeriodStart: now,
        currentPeriodEnd: periodEnd,
        stripeSubscriptionId: null, // Will be set when Stripe subscription is created
      });

      subscriptionRecord = await this.userSubscriptionRepository.save(
        subscriptionRecord,
      );
      this.logger.log(
        `Created subscription record (ID: ${subscriptionRecord.id}) with incomplete status`,
      );
    }

    const { instance } = await this.getInstance(organization.id || 1);

    this.logger.log(
      `Creating checkout session with Price ID: ${subscriptionPlan.stripePriceId}`,
    );

    try {
      // Verify the Price ID exists in Stripe
      try {
        const price = await instance.prices.retrieve(
          subscriptionPlan.stripePriceId,
        );
        this.logger.log(
          `Price verified: ${price.id}, active: ${price.active}, type: ${price.type}`,
        );
      } catch (priceError) {
        this.logger.error(
          `Price ID ${subscriptionPlan.stripePriceId} not found in Stripe: ${priceError.message}`,
        );
        throw new BadRequestException(
          `Price ID ${subscriptionPlan.stripePriceId} does not exist in your Stripe account. Please verify the Price ID is correct.`,
        );
      }

      // No trial period - subscriptions start immediately
      const subscriptionData: Stripe.Checkout.SessionCreateParams.SubscriptionData = {
        metadata: {
          organizationId: String(organization.id || '1'),
          userId: String(user.id),
          subscriptionPlanId: String(subscriptionPlanId),
          subscriptionRecordId: String(subscriptionRecord.id), // Link to our DB record
        },
      };

      const session = await instance.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price: subscriptionPlan.stripePriceId,
            quantity: 1,
          },
        ],
        mode: 'subscription',
        client_reference_id: String(user.id),
        customer_email: user.email,
        subscription_data: subscriptionData,
        success_url: query.successUrl,
        cancel_url: query.cancelUrl,
        metadata: {
          organizationId: String(organization.id || '1'),
          userId: String(user.id),
          subscriptionPlanId: String(subscriptionPlanId),
          subscriptionRecordId: String(subscriptionRecord.id), // Link to our DB record
        },
      });

      this.logger.log(
        `Subscription checkout session created: ${session.id}, URL: ${session.url}`,
      );

      if (!session.url) {
        this.logger.error(
          `Checkout session created but URL is missing. Session ID: ${session.id}`,
        );
        throw new BadRequestException(
          'Failed to create checkout session URL. Please check Stripe configuration.',
        );
      }

      return session;
    } catch (error) {
      this.logger.error(
        `Error creating subscription checkout session: ${error.message}`,
      );
      
      // If we created a subscription record but checkout session creation failed,
      // the record will remain with "incomplete" status
      // User can retry later, and we'll reuse the existing record
      if (subscriptionRecord) {
        this.logger.warn(
          `Subscription record (ID: ${subscriptionRecord.id}) created but checkout session failed. Record remains with incomplete status for retry.`,
        );
      }
      
      if (error.type === 'StripeInvalidRequestError') {
        throw new BadRequestException(
          `Invalid Stripe request: ${error.message}. Please verify the Price ID exists in your Stripe account.`,
        );
      }
      throw error;
    }
  }

  async createCheckoutSession(
    organization: OrganizationDto,
    user: UserReq,
    userCourses: UserCourseDto[],
    query: PaymentProcessDto,
    student: UserDto,
    userCoursesAndClasses?: {
      courseNames: string[];
      courseIds: number[];
      classNames: string[];
      classIds: number[];
    },
  ): Promise<Stripe.Response<Stripe.Checkout.Session>> {
    this.logger.log('Creating checkout session');

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] =
      userCourses.map((userCourse) => ({
        price_data: {
          currency: 'usd',
          product_data: { name: userCourse.course.courseName },
          unit_amount: Math.round(userCourse.costChargedUSD * 100),
        },
        quantity: 1,
      }));

    const { instance } = await this.getInstance(organization.id || 1);
    const birthdate = student.dateOfBirth
      ? new Date(student.dateOfBirth).toLocaleDateString('en-US')
      : new Date('2000-01-01').toLocaleDateString('en-US');

    return await instance.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      client_reference_id: String(user.id),
      customer_email: user.email,
      after_expiration: { recovery: { enabled: true } },
      ui_mode: 'hosted',
      mode: 'payment',
      success_url: query.successUrl,
      cancel_url: query.cancelUrl,
      metadata: {
        organizationId: organization.id || '1',
        userId: user.id,
        parentId: getStaticUserId(user, true),
        ...(Number(user.userType) === USER_TYPE.PARENT && {
          parentEmail: user.email,
          parentName: user.fullUserName,
        }),
        studentId: student.id,
        studentName: student.fullUserName,
        studentEmail: student.userEmail.email,
        isBirthdateSetByApp: student.dateOfBirth ? 'false' : 'true',
        studentDateOfBirth: birthdate,
        promoCode: userCourses
          .map((userCourse) => userCourse?.promoCode?.promoCode)
          .filter((code, index, self) => code && self.indexOf(code) === index)
          .join(','),

        // Custom metadata with classes, courses
        ...this.getLineItems(userCoursesAndClasses),
      },
      custom_fields: [
        {
          key: 'studentname',
          optional: false,
          label: {
            type: 'custom',
            custom: 'Student Name',
          },
          type: 'text',
          text: {
            default_value: student.fullUserName,
          },
        },
        {
          key: 'studentemailaddress',
          optional: false,
          label: {
            type: 'custom',
            custom: 'Student Email (to be used for account)',
          },
          type: 'text',
          text: {
            default_value: student.userEmail.email,
          },
        },
        {
          key: 'studentdateofbirth',
          optional: false,
          label: {
            type: 'custom',
            custom: 'Student Date of Birth',
          },
          type: 'text',
          text: {
            minimum_length: 4,
            maximum_length: 10,
            default_value: birthdate,
          },
        },
      ],
    });
  }

  async handleWebhook(req: RawBodyRequest<Request>) {
    this.logger.log('Handling incoming Stripe webhook');

    let event: Stripe.Event;

    try {
      const body = req.body as any;

      const { instance, config } = await this.getInstance(
        body?.data?.object?.metadata?.organizationId || 1,
      );

      event = instance.webhooks.constructEvent(
        req.rawBody,
        req.headers['stripe-signature'],
        config.webhookSecret,
      );
    } catch (error) {
      this.logger.error(`Error handling Stripe webhook: ${error.message}`);

      throw new BadRequestException('Error handling Stripe webhook');
    }

    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object as Stripe.PaymentIntent;

        // Skip subscription-related payment intents - they're handled by subscription webhooks
        // Check if this payment intent is for a subscription (has invoice or subscription metadata)
        const isSubscriptionPayment =
          paymentIntent.invoice ||
          paymentIntent.metadata?.subscriptionId ||
          paymentIntent.metadata?.subscription_plan_id ||
          (paymentIntent.metadata?.organizationId && 
           !paymentIntent.metadata?.courseId && 
           !paymentIntent.metadata?.studentId);

        if (isSubscriptionPayment) {
          this.logger.log(
            `Skipping payment_intent.succeeded for subscription payment: ${paymentIntent.id}`,
          );
          break;
        }

        // Try to complete payment, but don't fail if it's a subscription payment without a user_payment record
        try {
          await this.userPaymentService.completePayment(paymentIntent.id, true);
          this.logger.log(`Event ${event.type} handled successfully`);
        } catch (error: any) {
          // If payment not found and it might be subscription-related, log and skip
          if (error.message?.includes('User payment not found')) {
            this.logger.log(
              `Skipping payment_intent.succeeded - payment record not found (likely subscription payment): ${paymentIntent.id}`,
            );
          } else {
            throw error; // Re-throw if it's a different error
          }
        }

        break;

      case 'setup_intent.succeeded':
        const setupIntent = event.data.object as Stripe.SetupIntent;

        await this.userPaymentService.completePayment(setupIntent.id, true);
        this.logger.log(`Event ${event.type} handled successfully`);

        break;

      case 'checkout.session.completed':
        const session = event.data.object as Stripe.Checkout.Session;

        // For subscription checkouts, always process (metadata validation happens in handler)
        // For one-time payments, check FRONTEND_URL if it's set
        if (session.mode === 'subscription' && session.subscription) {
          // Handle subscription checkout completion
          await this.handleSubscriptionCheckoutCompleted(session);
        } else {
          // Existing one-time payment handling - check FRONTEND_URL if set
          if (
            process.env.FRONTEND_URL &&
            !String(session.success_url).includes(process.env.FRONTEND_URL) &&
            !String(session.cancel_url).includes(process.env.FRONTEND_URL)
          ) {
            this.logger.log(
              `Event ${event.type} is being ignored, not from letterly app`,
            );
            return;
          }
          await this.userPaymentService.completePayment(session.id);
        }
        this.logger.log(`Event ${event.type} handled successfully`);
        break;

      // Subscription lifecycle events
      case 'customer.subscription.created':
        await this.handleSubscriptionCreated(
          event.data.object as Stripe.Subscription,
        );
        break;

      case 'customer.subscription.updated':
        await this.handleSubscriptionUpdated(
          event.data.object as Stripe.Subscription,
        );
        break;

      case 'customer.subscription.deleted':
        await this.handleSubscriptionDeleted(
          event.data.object as Stripe.Subscription,
        );
        break;

      case 'invoice.payment_succeeded':
        await this.handleInvoicePaymentSucceeded(
          event.data.object as Stripe.Invoice,
        );
        break;

      case 'invoice.payment_failed':
        await this.handleInvoicePaymentFailed(
          event.data.object as Stripe.Invoice,
        );
        break;

      case 'customer.subscription.trial_will_end':
        await this.handleTrialWillEnd(
          event.data.object as Stripe.Subscription,
        );
        break;

      default:
        this.logger.log(`Unhandled event: ${event.type}`);
    }
  }

  async createPaymentIntent(
    organization: OrganizationDto,
    user: UserReq,
    userCourses: UserCourseDto[],
    query: PaymentProcessIntentDto,
    student: UserDto,
    totalAmount: number,
    userCoursesAndClasses?: {
      courseNames: string[];
      courseIds: number[];
      classNames: string[];
      classIds: number[];
    },
  ): Promise<Stripe.Response<Stripe.PaymentIntent | Stripe.SetupIntent>> {
    const { instance } = await this.getInstance(organization.id || 1);
    const customerId = await this.getOrCreateCustomer(
      instance,
      organization,
      user,
    );

    const isParent: boolean = [USER_TYPE.PARENT, USER_TYPE.GUARDIAN].includes(
      Number(user.userType),
    );

    if (totalAmount === 0) {
      return await instance.setupIntents.create({
        customer: customerId,
        metadata: {
          organizationId: organization.id || '1',
          userId: user.id,
          ...(isParent && {
            parentId: getStaticUserId(user, true),
            parentEmail: user.email,
            parentName: user.fullUserName,
          }),
          userType: isParent ? 'parent' : 'student',
          studentId: student.id,
          studentName: student.fullUserName,
          studentEmail: student.userEmail.email,
          promoCode: userCourses
            .map((userCourse) => userCourse?.promoCode?.promoCode)
            .filter((code, index, self) => code && self.indexOf(code) === index)
            .join(','),
          // Custom metadata with classes, courses
          ...this.getLineItems(userCoursesAndClasses),
        },
      });
    } else if (totalAmount <= 50) {
      throw new BadRequestException(
        'Payment amount is below the minimum required amount of $0.50. Please add more courses or contact support for assistance.',
      );
    } else {
      return await instance.paymentIntents.create({
        customer: customerId,
        amount: Math.round(totalAmount),
        currency: 'usd',
        payment_method_types: ['card'],
        automatic_payment_methods: {
          enabled: false,
        },
        metadata: {
          organizationId: organization.id || '1',
          userId: user.id,
          ...(isParent && {
            parentId: getStaticUserId(user, true),
            parentEmail: user.email,
            parentName: user.fullUserName,
          }),
          userType: isParent ? 'parent' : 'student',
          studentId: student.id,
          studentName: student.fullUserName,
          studentEmail: student.userEmail.email,
          promoCode: userCourses
            .map((userCourse) => userCourse?.promoCode?.promoCode)
            .filter((code, index, self) => code && self.indexOf(code) === index)
            .join(','),
          // Custom metadata with classes, courses
          ...this.getLineItems(userCoursesAndClasses),
        },
        receipt_email: user.email,
        description: `Payment for courses: ${userCourses.map((uc) => uc.course.courseName).join(', ')}`,
      });
    }
  }

  private async getOrCreateCustomer(
    instance: Stripe,
    organization: OrganizationDto,
    user: UserReq,
  ): Promise<string> {
    // Try to find existing customer by email within this Stripe account (per organization)
    const existing = await instance.customers.list({
      email: user.email,
      limit: 1,
    });

    if (existing.data.length > 0) {
      return existing.data[0].id;
    }

    const created = await instance.customers.create({
      email: user.email,
      name: user.fullUserName,
      metadata: {
        organizationId: String(organization.id || '1'),
        userId: String(user.id),
        userType: String(user.userType),
      },
    });

    return created.id;
  }

  // Subscription webhook handlers
  private async handleSubscriptionCheckoutCompleted(
    session: Stripe.Checkout.Session,
  ): Promise<void> {
    this.logger.log('Handling subscription checkout completion');

    const subscriptionId = session.subscription as string;
    const metadata = session.metadata || {};

    if (!subscriptionId) {
      this.logger.warn('No subscription ID in checkout session');
      return;
    }

    // Get subscription from Stripe to get full details
    const { instance } = await this.getInstance(
      Number(metadata.organizationId) || 1,
    );
    const stripeSubscription = await instance.subscriptions.retrieve(
      subscriptionId,
    );

    // Merge session metadata with subscription metadata (subscription metadata takes precedence)
    const combinedMetadata = {
      ...metadata,
      ...stripeSubscription.metadata,
    };

    // Update subscription in database (will find existing record by subscriptionRecordId or create new)
    await this.createSubscriptionFromStripe(
      stripeSubscription,
      combinedMetadata,
    );
  }

  private async handleSubscriptionCreated(
    subscription: Stripe.Subscription,
  ): Promise<void> {
    this.logger.log(`Subscription created: ${subscription.id}`);

    const metadata = subscription.metadata || {};
    await this.createSubscriptionFromStripe(subscription, metadata);
  }

  private async handleSubscriptionUpdated(
    subscription: Stripe.Subscription,
  ): Promise<void> {
    this.logger.log(`Subscription updated: ${subscription.id}`);

    const metadata = subscription.metadata || {};
    const userId = Number(metadata.userId);
    const organizationId = Number(metadata.organizationId);

    if (!userId || !organizationId) {
      this.logger.warn(
        'Missing userId or organizationId in subscription metadata',
      );
      return;
    }

    // Update subscription in database
    // First try to find by stripeSubscriptionId, then by user+organization
    let userSubscription = await this.userSubscriptionRepository.findOne({
      where: {
        stripeSubscriptionId: subscription.id,
      },
    });

    if (!userSubscription) {
      userSubscription = await this.userSubscriptionRepository.findOne({
        where: {
          userId,
          organizationId,
        },
        order: {
          createdAt: 'DESC',
        },
      });
    }

    if (userSubscription) {
      const oldStatus = userSubscription.status;
      const oldPlanId = userSubscription.subscriptionPlanId;
      
      // Always update status and stripeSubscriptionId
      userSubscription.status = subscription.status as SubscriptionStatus;
      userSubscription.stripeSubscriptionId = subscription.id;

      // Update period dates based on subscription status
      if (
        subscription.status === SubscriptionStatus.ACTIVE ||
        subscription.status === SubscriptionStatus.TRIALING
      ) {
        // For active/trialing subscriptions, use actual Stripe period dates
        if (
          subscription.current_period_start &&
          subscription.current_period_end &&
          typeof subscription.current_period_start === 'number' &&
          typeof subscription.current_period_end === 'number' &&
          !isNaN(subscription.current_period_start) &&
          !isNaN(subscription.current_period_end)
        ) {
          userSubscription.currentPeriodStart = new Date(
            subscription.current_period_start * 1000,
          );
          userSubscription.currentPeriodEnd = new Date(
            subscription.current_period_end * 1000,
          );
          this.logger.log(
            `Updated period dates from Stripe for subscription ${subscription.id}`,
          );
        } else {
          this.logger.warn(
            `Subscription ${subscription.id} is ${subscription.status} but missing period dates. Keeping existing dates.`,
          );
        }
      } else if (
        subscription.status === SubscriptionStatus.INCOMPLETE ||
        subscription.status === SubscriptionStatus.INCOMPLETE_EXPIRED
      ) {
        // For incomplete subscriptions, keep existing placeholder dates
        // They will be updated when payment succeeds (for incomplete)
        // For incomplete_expired, we keep the record and will clean it up
        // when user tries to subscribe again
        this.logger.log(
          `Subscription ${subscription.id} is ${subscription.status}, keeping existing placeholder dates`,
        );
      }

      await this.userSubscriptionRepository.save(userSubscription);
      this.logger.log(
        `Subscription ${subscription.id} updated in database, status: ${subscription.status}`,
      );

      // Check if subscription was cancelled and we need to archive the Stripe Price
      // subscription.status is a Stripe status string, userSubscription.status is our enum
      if (
        oldStatus !== SubscriptionStatus.CANCELLED &&
        (subscription.status === 'canceled' || subscription.status === 'unpaid')
      ) {
        // Fetch organization to get full DTO
        const organizationRepo = this.dataSource.getRepository('organization');
        const org = await organizationRepo.findOne({
          where: { id: organizationId },
        });
        
        if (org) {
          // Create minimal OrganizationDto with only required fields for checkAndArchivePriceIfNeeded
          const organization = {
            id: org.id,
            organizationName: org.organizationName,
            organizationShortName: org.organizationShortName,
          } as Partial<OrganizationDto> as OrganizationDto;
          await this.checkAndArchivePriceIfNeeded(
            organization,
            oldPlanId,
          );
        }
      }
    } else {
      // If not found, try to create it
      this.logger.log(
        `Subscription ${subscription.id} not found in database, attempting to create`,
      );
      await this.createSubscriptionFromStripe(subscription, metadata);
    }
  }

  private async handleSubscriptionDeleted(
    subscription: Stripe.Subscription,
  ): Promise<void> {
    this.logger.log(`Subscription deleted: ${subscription.id}`);

    const userSubscription = await this.dataSource
      .getRepository(UserSubscription)
      .findOne({
        where: {
          stripeSubscriptionId: subscription.id,
        },
      });

    if (userSubscription) {
      const subscriptionPlanId = userSubscription.subscriptionPlanId;
      const organizationId = userSubscription.organizationId;
      
      userSubscription.status = SubscriptionStatus.CANCELLED;
      userSubscription.deletedAt = new Date();
      await this.dataSource
        .getRepository(UserSubscription)
        .save(userSubscription);
      this.logger.log(
        `Subscription ${subscription.id} marked as cancelled in database`,
      );

      // Check if we need to archive the Stripe Price for soft-deleted plan
      // Fetch organization to get full DTO
      const organizationRepo = this.dataSource.getRepository('organization');
      const org = await organizationRepo.findOne({
        where: { id: organizationId },
      });
      
      if (org) {
        // Create minimal OrganizationDto with only required fields for checkAndArchivePriceIfNeeded
        const organization = {
          id: org.id,
          organizationName: org.organizationName,
          organizationShortName: org.organizationShortName,
        } as Partial<OrganizationDto> as OrganizationDto;
        await this.checkAndArchivePriceIfNeeded(
          organization,
          subscriptionPlanId,
        );
      }
    } else {
      this.logger.warn(
        `Subscription ${subscription.id} not found in database`,
      );
    }
  }

  private async handleInvoicePaymentSucceeded(
    invoice: Stripe.Invoice,
  ): Promise<void> {
    this.logger.log(`Invoice payment succeeded: ${invoice.id}`);

    if (invoice.subscription) {
      const subscriptionId = invoice.subscription as string;
      
      // Try to get organization from invoice metadata, fallback to subscription metadata
      const metadata = invoice.metadata || {};
      let organizationId = Number(metadata.organizationId);
      
      // If not in invoice metadata, retrieve subscription to get metadata
      if (!organizationId) {
        const { instance } = await this.getInstance(1);
        const subscription = await instance.subscriptions.retrieve(
          subscriptionId,
        );
        organizationId = Number(subscription.metadata?.organizationId) || 1;
      }
      
      const { instance } = await this.getInstance(organizationId);
      const subscription = await instance.subscriptions.retrieve(
        subscriptionId,
      );

      // Update subscription status to active
      await this.handleSubscriptionUpdated(subscription);
    }
  }

  private async handleInvoicePaymentFailed(
    invoice: Stripe.Invoice,
  ): Promise<void> {
    this.logger.log(`Invoice payment failed: ${invoice.id}`);

    if (invoice.subscription) {
      const subscriptionId = invoice.subscription as string;
      const userSubscription = await this.dataSource
        .getRepository(UserSubscription)
        .findOne({
          where: {
            stripeSubscriptionId: subscriptionId,
          },
        });

      if (userSubscription) {
        userSubscription.status = SubscriptionStatus.PAST_DUE;
        await this.dataSource
          .getRepository(UserSubscription)
          .save(userSubscription);
        this.logger.log(
          `Subscription ${subscriptionId} marked as past_due in database`,
        );
      } else {
        this.logger.warn(
          `Subscription ${subscriptionId} not found in database`,
        );
      }
    }
  }

  private async handleTrialWillEnd(
    subscription: Stripe.Subscription,
  ): Promise<void> {
    this.logger.log(`Trial will end soon: ${subscription.id}`);
    // Optional: Send notification email to user
    // This is just a notification event - no database changes needed
  }

  private async createSubscriptionFromStripe(
    stripeSubscription: Stripe.Subscription,
    metadata: Record<string, string>,
  ): Promise<void> {
    const userId = Number(metadata.userId);
    const organizationId = Number(metadata.organizationId);
    const subscriptionPlanId = Number(metadata.subscriptionPlanId);
    const subscriptionRecordId = metadata.subscriptionRecordId
      ? Number(metadata.subscriptionRecordId)
      : null;

    this.logger.log(
      `Creating subscription from Stripe: ${stripeSubscription.id}, userId: ${userId}, organizationId: ${organizationId}, planId: ${subscriptionPlanId}`,
    );
    this.logger.log(
      `Subscription status: ${stripeSubscription.status}, period_start: ${stripeSubscription.current_period_start}, period_end: ${stripeSubscription.current_period_end}`,
    );

    if (!userId || !organizationId) {
      this.logger.error(
        `Missing userId or organizationId in subscription metadata. Metadata: ${JSON.stringify(metadata)}`,
      );
      return;
    }

    // Check if subscription already exists
    // First try by subscriptionRecordId (if provided in metadata), then by stripeSubscriptionId, then by user+organization
    let existing: UserSubscription | null = null;

    if (subscriptionRecordId) {
      existing = await this.userSubscriptionRepository.findOne({
        where: {
          id: subscriptionRecordId,
        },
      });
      if (existing) {
        this.logger.log(
          `Found subscription record by ID: ${subscriptionRecordId}`,
        );
      }
    }

    if (!existing) {
      existing = await this.userSubscriptionRepository.findOne({
        where: {
          stripeSubscriptionId: stripeSubscription.id,
        },
      });
    }

    if (!existing) {
      existing = await this.userSubscriptionRepository.findOne({
        where: {
          userId,
          organizationId,
        },
        order: {
          createdAt: 'DESC',
        },
      });
    }

    if (existing) {
      // Update existing subscription record
      existing.stripeSubscriptionId = stripeSubscription.id;
      existing.status = stripeSubscription.status as SubscriptionStatus;

      // Update period dates based on subscription status
      if (
        stripeSubscription.status === SubscriptionStatus.ACTIVE ||
        stripeSubscription.status === SubscriptionStatus.TRIALING
      ) {
        // For active/trialing subscriptions, use actual Stripe period dates
        if (
          stripeSubscription.current_period_start &&
          stripeSubscription.current_period_end &&
          typeof stripeSubscription.current_period_start === 'number' &&
          typeof stripeSubscription.current_period_end === 'number' &&
          !isNaN(stripeSubscription.current_period_start) &&
          !isNaN(stripeSubscription.current_period_end)
        ) {
          existing.currentPeriodStart = new Date(
            stripeSubscription.current_period_start * 1000,
          );
          existing.currentPeriodEnd = new Date(
            stripeSubscription.current_period_end * 1000,
          );
        }
      } else if (
        stripeSubscription.status === SubscriptionStatus.INCOMPLETE ||
        stripeSubscription.status === SubscriptionStatus.INCOMPLETE_EXPIRED
      ) {
        // For incomplete subscriptions, keep placeholder dates (they're already set)
        // Period dates will be updated when payment succeeds
        this.logger.log(
          `Subscription ${stripeSubscription.id} is ${stripeSubscription.status}, keeping placeholder dates`,
        );
      }

      if (subscriptionPlanId) {
        existing.subscriptionPlanId = subscriptionPlanId;
      }

      await this.userSubscriptionRepository.save(existing);
      this.logger.log(
        `Updated existing subscription (ID: ${existing.id}) for user ${userId}, organization ${organizationId}, status: ${stripeSubscription.status}`,
      );
    } else {
      // No existing record found - this shouldn't happen if we create record before checkout
      // But handle it gracefully by creating a new record
      this.logger.warn(
        `No existing subscription record found for user ${userId}, organization ${organizationId}. Creating new record.`,
      );

      // For new records, we need period dates
      // If incomplete, use placeholder dates; if active, use Stripe dates
      let periodStart: Date;
      let periodEnd: Date;

      if (
        stripeSubscription.status === SubscriptionStatus.ACTIVE ||
        stripeSubscription.status === SubscriptionStatus.TRIALING
      ) {
        // Use actual Stripe dates
        if (
          stripeSubscription.current_period_start &&
          stripeSubscription.current_period_end &&
          typeof stripeSubscription.current_period_start === 'number' &&
          typeof stripeSubscription.current_period_end === 'number'
        ) {
          periodStart = new Date(
            stripeSubscription.current_period_start * 1000,
          );
          periodEnd = new Date(stripeSubscription.current_period_end * 1000);
        } else {
          // Fallback to placeholder dates if Stripe dates are missing
          const now = new Date();
          periodStart = now;
          // Get billing interval from subscription plan
          const plan = await this.subscriptionPlanRepository.findOne({
            where: { id: subscriptionPlanId },
          });
          periodEnd = plan
            ? this.calculatePlaceholderPeriodEnd(now, plan.billingInterval)
            : new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // Default to 30 days
        }
      } else {
        // For incomplete subscriptions, use placeholder dates
        const now = new Date();
        periodStart = now;
        const plan = await this.subscriptionPlanRepository.findOne({
          where: { id: subscriptionPlanId },
        });
        periodEnd = plan
          ? this.calculatePlaceholderPeriodEnd(now, plan.billingInterval)
          : new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
      }

      const newSubscription = this.userSubscriptionRepository.create({
        userId,
        organizationId,
        subscriptionPlanId: subscriptionPlanId || null,
        stripeSubscriptionId: stripeSubscription.id,
        status: stripeSubscription.status as any,
        currentPeriodStart: periodStart,
        currentPeriodEnd: periodEnd,
      });

      await this.userSubscriptionRepository.save(newSubscription);
      this.logger.log(
        `Created new subscription (ID: ${newSubscription.id}) for user ${userId}, organization ${organizationId}`,
      );
    }
  }

  private getLineItems(userCoursesAndClasses?: {
    courseNames: string[];
    courseIds: number[];
    classNames: string[];
    classIds: number[];
  }): {
    courseNames: string;
    courseIds: string;
    classNames: string;
    classIds: string;
  } {
    const output: {
      courseNames: string;
      courseIds: string;
      classNames: string;
      classIds: string;
    } = {
      courseNames: '',
      courseIds: '',
      classNames: '',
      classIds: '',
    };

    if (
      userCoursesAndClasses?.courseNames.length > 0 &&
      userCoursesAndClasses?.courseIds.length > 0
    ) {
      output.courseNames =
        '"' + userCoursesAndClasses.courseNames.join('","') + '"';
      output.courseIds =
        '"' + userCoursesAndClasses.courseIds.join('","') + '"';
    }

    if (
      userCoursesAndClasses?.classNames.length > 0 &&
      userCoursesAndClasses?.classIds.length > 0
    ) {
      output.classNames =
        '"' + userCoursesAndClasses.classNames.join('","') + '"';
      output.classIds = '"' + userCoursesAndClasses.classIds.join('","') + '"';
    }

    return output;
  }

  /**
   * Get or create a Stripe Product for an organization
   * This ensures each organization has its own Product in Stripe
   */
  async getOrCreateOrganizationProduct(
    organization: OrganizationDto,
  ): Promise<string> {
    const { instance } = await this.getInstance(organization.id || 1);

    // First check: Look for stripeSubscriptionProductId in organization table (source of truth)
    const organizationRepo = this.dataSource.getRepository('organization');
    const orgRecord = await organizationRepo.findOne({
      where: { id: organization.id },
    });

    if (orgRecord?.stripeSubscriptionProductId) {
      // Verify the product still exists in Stripe
      try {
        await instance.products.retrieve(orgRecord.stripeSubscriptionProductId);
        this.logger.log(
          `Using existing Stripe Product ${orgRecord.stripeSubscriptionProductId} from organization table for organization ${organization.id}`,
        );
        
        // Sync to all existing subscription plans (denormalization)
        await this.syncProductIdToPlans(organization.id, orgRecord.stripeSubscriptionProductId);
        
        return orgRecord.stripeSubscriptionProductId;
      } catch (error) {
        this.logger.warn(
          `Product ${orgRecord.stripeSubscriptionProductId} from organization not found in Stripe, will create new one`,
        );
        // Product doesn't exist, will create a new one below
      }
    }

    // Second check: Check existing subscription plans (backward compatibility)
    const existingPlan = await this.subscriptionPlanRepository.findOne({
      where: {
        organizationId: organization.id,
        stripeProductId: Not(IsNull()),
      },
    });

    if (existingPlan?.stripeProductId) {
      // Verify the product still exists in Stripe
      try {
        await instance.products.retrieve(existingPlan.stripeProductId);
        this.logger.log(
          `Using existing Stripe Product ${existingPlan.stripeProductId} from subscription plan for organization ${organization.id}`,
        );
        
        // Store in organization table (source of truth) and sync to all plans
        await organizationRepo.update(
          { id: organization.id },
          { stripeSubscriptionProductId: existingPlan.stripeProductId },
        );
        await this.syncProductIdToPlans(organization.id, existingPlan.stripeProductId);
        
        return existingPlan.stripeProductId;
      } catch (error) {
        this.logger.warn(
          `Existing Product ${existingPlan.stripeProductId} not found in Stripe, creating new one`,
        );
        // Product doesn't exist, will create a new one below
      }
    }

    // Create a new Product for this organization
    // Product name format: "{organizationName} Subscription"
    const productName = `${organization.organizationName} Subscription`;
    const product = await instance.products.create({
      name: productName,
      description: `Subscription plans for ${organization.organizationName}`,
      metadata: {
        organizationId: String(organization.id),
        organizationShortName: organization.organizationShortName || '',
      },
    });

    this.logger.log(
      `Created new Stripe Product ${product.id} for organization ${organization.id}`,
    );

    // Store in organization table (source of truth)
    await organizationRepo.update(
      { id: organization.id },
      { stripeSubscriptionProductId: product.id },
    );

    // Sync to all existing subscription plans (denormalization)
    await this.syncProductIdToPlans(organization.id, product.id);

    return product.id;
  }

  /**
   * Sync Product ID to all subscription plans for an organization (denormalization)
   */
  private async syncProductIdToPlans(
    organizationId: number,
    productId: string,
  ): Promise<void> {
    const plans = await this.subscriptionPlanRepository.find({
      where: { organizationId },
    });

    for (const plan of plans) {
      if (plan.stripeProductId !== productId) {
        plan.stripeProductId = productId;
        await this.subscriptionPlanRepository.save(plan);
      }
    }

    if (plans.length > 0) {
      this.logger.log(
        `Synced Product ID ${productId} to ${plans.length} subscription plan(s) for organization ${organizationId}`,
      );
    }
  }

  /**
   * Archive a Stripe Price (set active: false)
   */
  async archiveSubscriptionPlanPrice(
    organization: OrganizationDto,
    priceId: string,
  ): Promise<void> {
    const { instance } = await this.getInstance(organization.id || 1);

    try {
      await instance.prices.update(priceId, {
        active: false,
      });
      this.logger.log(
        `Archived Stripe Price ${priceId} for organization ${organization.id}`,
      );
    } catch (error) {
      this.logger.error(
        `Failed to archive Stripe Price ${priceId}: ${error.message}`,
      );
      throw error;
    }
  }

  /**
   * Check if a subscription plan is soft-deleted and has no active subscriptions.
   * If so, archive the Stripe Price.
   */
  async checkAndArchivePriceIfNeeded(
    organization: OrganizationDto,
    subscriptionPlanId: number,
  ): Promise<void> {
    // Get the subscription plan (including soft-deleted)
    const plan = await this.subscriptionPlanRepository.findOne({
      where: { id: subscriptionPlanId, organizationId: organization.id },
      withDeleted: true,
    });

    if (!plan) {
      return;
    }

    // Only check if plan is soft-deleted
    if (!plan.deletedAt) {
      return;
    }

    // Check if plan has any active subscriptions
    const activeSubscriptions = await this.userSubscriptionRepository.count({
      where: {
        subscriptionPlanId: plan.id,
        deletedAt: IsNull(),
        status: In([SubscriptionStatus.ACTIVE, SubscriptionStatus.TRIALING]),
      },
    });

    // If no active subscriptions and plan has a Stripe Price ID, archive it
    if (activeSubscriptions === 0 && plan.stripePriceId) {
      await this.archiveSubscriptionPlanPrice(
        organization,
        plan.stripePriceId,
      );
      this.logger.log(
        `Archived Stripe Price ${plan.stripePriceId} for soft-deleted plan ${plan.id} - no active subscriptions remaining`,
      );
    }
  }

  /**
   * Create a Stripe Price for a subscription plan
   */
  async createSubscriptionPlanPrice(
    organization: OrganizationDto,
    productId: string,
    billingInterval: BillingInterval,
    priceUSD: number,
  ): Promise<string> {
    const { instance } = await this.getInstance(organization.id || 1);

    const price = await instance.prices.create({
      product: productId,
      unit_amount: Math.round(priceUSD * 100), // Convert to cents
      currency: 'usd',
      recurring: {
        interval: billingInterval as 'month' | 'year',
      },
      metadata: {
        organizationId: String(organization.id),
        organizationShortName: organization.organizationShortName || '',
      },
    });

    this.logger.log(
      `Created new Stripe Price ${price.id} for organization ${organization.id}`,
    );

    return price.id;
  }

  async updateSubscriptionPlanPrice(
    organization: OrganizationDto,
    plan: SubscriptionPlan,
    newPriceUSD: number,
  ): Promise<SubscriptionPlan> {
    this.logger.log(
      `Updating subscription plan ${plan.id} price from $${plan.priceUSD} to $${newPriceUSD}`,
    );

    const { instance } = await this.getInstance(organization.id || 1);

    // Get or create Product for this organization
    let productId: string;
    if (plan.stripeProductId) {
      // Use existing product ID
      productId = plan.stripeProductId;
      // Verify it still exists
      try {
        await instance.products.retrieve(productId);
      } catch (error) {
        this.logger.warn(
          `Product ${productId} not found, creating new one for organization`,
        );
        productId = await this.getOrCreateOrganizationProduct(organization);
      }
    } else {
      // No product ID, get or create one
      productId = await this.getOrCreateOrganizationProduct(organization);
    }

    // Store the old price ID before updating
    const oldPriceId = plan.stripePriceId;

    // Create new Stripe Price with the new amount
    const newPrice = await instance.prices.create({
      product: productId,
      unit_amount: Math.round(newPriceUSD * 100), // Convert to cents
      currency: 'usd',
      recurring: {
        interval: plan.billingInterval,
      },
    });

    this.logger.log(`Created new Stripe Price: ${newPrice.id}`);

    // Update subscription plan record
    plan.stripePriceId = newPrice.id;
    plan.stripeProductId = productId;
    plan.priceUSD = newPriceUSD;
    const updatedPlan = await this.subscriptionPlanRepository.save(plan);

    // Find all active and trialing subscriptions using this plan
    const activeSubscriptions = await this.dataSource
      .getRepository(UserSubscription)
      .createQueryBuilder('us')
      .where('us.subscriptionPlanId = :planId', { planId: plan.id })
      .andWhere('us.organizationId = :organizationId', {
        organizationId: organization.id,
      })
      .andWhere('us.deletedAt IS NULL')
      .andWhere('(us.status = :activeStatus OR us.status = :trialingStatus)', {
        activeStatus: SubscriptionStatus.ACTIVE,
        trialingStatus: SubscriptionStatus.TRIALING,
      })
      .getMany();

    this.logger.log(
      `Found ${activeSubscriptions.length} active subscriptions to update`,
    );

    // Update each subscription in Stripe to use the new price
    for (const subscription of activeSubscriptions) {
      if (!subscription.stripeSubscriptionId) {
        this.logger.warn(
          `Subscription ${subscription.id} does not have a Stripe subscription ID, skipping`,
        );
        continue;
      }

      try {
        // Get the subscription from Stripe to find the subscription item
        const stripeSubscription = await instance.subscriptions.retrieve(
          subscription.stripeSubscriptionId,
        );

        if (stripeSubscription.items.data.length === 0) {
          this.logger.warn(
            `Subscription ${subscription.stripeSubscriptionId} has no items, skipping`,
          );
          continue;
        }

        // Update the subscription item to use the new price
        // proration_behavior: 'none' means the new price takes effect at the next billing cycle
        await instance.subscriptions.update(subscription.stripeSubscriptionId, {
          items: [
            {
              id: stripeSubscription.items.data[0].id,
              price: newPrice.id,
            },
          ],
          proration_behavior: 'none', // Apply at next billing cycle
        });

        this.logger.log(
          `Updated subscription ${subscription.stripeSubscriptionId} to use new price ${newPrice.id}`,
        );
      } catch (error) {
        this.logger.error(
          `Failed to update subscription ${subscription.stripeSubscriptionId}: ${error.message}`,
        );
        // Continue with other subscriptions even if one fails
      }
    }

    // Archive the old Stripe Price after all subscriptions are updated
    if (oldPriceId) {
      try {
        await this.archiveSubscriptionPlanPrice(organization, oldPriceId);
        this.logger.log(
          `Archived old Stripe Price ${oldPriceId} after updating plan ${plan.id} to new price ${newPrice.id}`,
        );
      } catch (error) {
        // Log error but don't fail the entire operation
        this.logger.error(
          `Failed to archive old Stripe Price ${oldPriceId}: ${error.message}. Plan update succeeded, but old price remains active.`,
        );
      }
    }

    this.logger.log(
      `Successfully updated subscription plan ${plan.id} price to $${newPriceUSD}`,
    );

    return updatedPlan;
  }
}
