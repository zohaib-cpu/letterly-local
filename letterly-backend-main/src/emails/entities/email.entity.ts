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
import { EmailTemplate } from './email-template.entity';
import { Organization } from '../../organizations/entities/organization.entity';
import { User } from '../../user/entities/user.entity';
import { EmailStatus } from './email-status.entity';
import { Event } from '../../events/entities/event.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.EMAIL,
})
export class Email {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column({ nullable: true })
  emailAddress: string;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @ManyToOne(() => User)
  @JoinColumn()
  createdByUser: User;

  @ManyToOne(() => EmailTemplate)
  @JoinColumn()
  emailTemplate: EmailTemplate;

  @Column({ default: false })
  processed: boolean;

  @Column({ type: 'timestamptz' })
  processingDateTime: Date;

  @ManyToOne(() => Event)
  @JoinColumn()
  event: Event;

  @Column()
  distributionString: string;

  @Column({ nullable: true })
  notificationString: string;

  @Column({ default: false })
  acknowledged: boolean;

  @ManyToOne(() => EmailStatus)
  @JoinColumn()
  emailStatus: EmailStatus;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
