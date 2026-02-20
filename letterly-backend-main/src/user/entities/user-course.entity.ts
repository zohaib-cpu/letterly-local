import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';
import { Course } from '../../programs/entities/course.entity';
import { TutoringSubject } from '../../programs/entities/tutoring-subject.entity';
import { User } from './user.entity';
import { PromoCode } from '../../payments/entities/promo-code.entity';
import { UserPayment } from './user-payment.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.USER_COURSE,
})
export class UserCourse {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @ManyToOne(() => Course)
  @JoinColumn()
  course: Course;

  @ManyToOne(() => TutoringSubject)
  tutoringSubject: TutoringSubject;

  @ManyToOne(() => PromoCode)
  @JoinColumn()
  promoCode: PromoCode;

  @Column({ type: 'float' })
  baseCostUSD: number;

  @Column({ type: 'float' })
  costChargedUSD: number;

  @ManyToOne(() => UserPayment)
  @JoinColumn()
  userPayment: UserPayment;

  @Column({ type: 'simple-array', nullable: true })
  classIds: number[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
