import {
  BeforeInsert,
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';
import { DB_TABLES } from '../../config/db-tables';
import { encrypt } from '../../util/encryption.util';

@Entity({
  name: DB_TABLES.PAYMENT_PROCESSOR,
})
export class PaymentProcessor {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @OneToOne(() => Organization, (organization) => organization.paymentProcessor)
  @JoinColumn()
  organization: Organization;

  @Column({ default: 'Stripe' })
  paymentProcessorName: string;

  @Column({ default: '' })
  secretKey: string;

  @Column({ default: '' })
  webhookSecret: string;

  @BeforeInsert()
  encryptSensitiveData() {
    if (this.secretKey) {
      this.secretKey = encrypt(this.secretKey || '-not-set-');
    }

    if (this.webhookSecret) {
      this.webhookSecret = encrypt(this.webhookSecret || '-not-set-');
    }
  }
}
