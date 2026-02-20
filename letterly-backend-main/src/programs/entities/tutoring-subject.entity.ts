import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Generated,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';
import { Course } from './course.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.TUTORING_SUBJECT,
})
export class TutoringSubject {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Course)
  @JoinColumn()
  course: Course;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column({ type: 'float' })
  costUSD: number;

  @Column()
  subscription: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  subscriptionFrom: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  subscriptionTo: Date | null;

  @Column()
  tutoringSubjectName: string;

  @Column()
  @Generated('increment')
  order: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
