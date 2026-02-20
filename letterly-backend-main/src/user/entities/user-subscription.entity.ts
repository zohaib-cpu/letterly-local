import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Organization } from '../../organizations/entities/organization.entity';
import { SubscriptionPlan } from '../../payments/entities/subscription-plan.entity';
import { DB_TABLES } from '../../config/db-tables';
import { SubscriptionStatus } from '../../payments/constants/subscription-status.enum';

@Entity({
  name: DB_TABLES.USER_SUBSCRIPTION,
})
@Index('IDX_user_subscription_organization', ['organizationId'])
@Index('IDX_user_subscription_stripe', ['stripeSubscriptionId'], {
  where: '"stripeSubscriptionId" IS NOT NULL',
})
@Index('IDX_user_subscription_user_status', ['userId', 'status'])
@Index('IDX_user_subscription_user_organization', ['userId', 'organizationId'])
export class UserSubscription {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @Column({ type: 'bigint' })
  userId: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @Column({ type: 'bigint' })
  organizationId: number;

  @ManyToOne(() => SubscriptionPlan)
  @JoinColumn({ name: 'subscriptionPlanId' })
  subscriptionPlan: SubscriptionPlan;

  @Column({ type: 'bigint' })
  subscriptionPlanId: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  stripeSubscriptionId: string;

  @Column({
    type: 'varchar',
    length: 50,
    default: SubscriptionStatus.ACTIVE,
  })
  status: SubscriptionStatus;

  @Column({ type: 'timestamptz' })
  currentPeriodStart: Date;

  @Column({ type: 'timestamptz' })
  currentPeriodEnd: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}

