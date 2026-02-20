import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { PaymentProcessor } from '../../payments/entities/payment-processor.entity';
import { UserCourse } from './user-course.entity';
import { User } from './user.entity';

@Entity({
  name: DB_TABLES.USER_PAYMENT,
})
export class UserPayment {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn()
  parent: User | null;

  @Column({ type: 'float' })
  paymentUSD: number;

  @Column({ type: 'timestamptz', nullable: true })
  paymentDate: Date | null;

  @ManyToOne(() => PaymentProcessor)
  @JoinColumn()
  paymentProcessor: PaymentProcessor;

  @Column({ type: 'boolean', default: true })
  paymentPending: boolean;

  @Column({ type: 'jsonb', nullable: true })
  detailedFields: {
    stripeCheckoutSessionId?: string;
    stripePaymentIntentId?: string;
  };

  @OneToMany(() => UserCourse, (userCourse) => userCourse.userPayment)
  userCourses: UserCourse[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
