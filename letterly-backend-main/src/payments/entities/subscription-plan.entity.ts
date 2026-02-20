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
import { Organization } from '../../organizations/entities/organization.entity';
import { DB_TABLES } from '../../config/db-tables';
import { BillingInterval } from '../constants/billing-interval.enum';

@Entity({
  name: DB_TABLES.SUBSCRIPTION_PLAN,
})
@Index('IDX_subscription_plan_organization_active', [
  'organizationId',
  'active',
])
export class SubscriptionPlan {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @Column({ type: 'bigint' })
  organizationId: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  stripePriceId: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  stripeProductId: string;

  @Column({ type: 'varchar', length: 20 })
  billingInterval: BillingInterval;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  priceUSD: number;

  @Column({ type: 'integer', default: 7 })
  trialDays: number;

  @Column({ type: 'boolean', default: true })
  active: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamptz', nullable: true })
  deletedAt: Date;
}

