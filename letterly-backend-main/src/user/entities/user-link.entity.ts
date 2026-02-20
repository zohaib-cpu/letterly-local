import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Index,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  JoinColumn,
  BeforeInsert,
  ManyToOne,
} from 'typeorm';
import { UserLinkType } from './user-link-type.entity';
import { UserLinkObjectType } from './user-link-object-type.entity';
import { UserLinkStatus } from './user-link-status.entity';
import { User } from './user.entity';
import { differenceInDays } from 'date-fns';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.USER_LINK,
})
@Index('user_link_UNIQUE', ['from', 'toId', 'userLinkType'], { unique: true })
@Index('user_link_hash_UNIQUE', ['hash'], {
  unique: true,
  where: 'hash IS NOT NULL',
})
export class UserLink {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => User)
  @JoinColumn()
  from: User;

  @Column({ type: 'bigint' })
  toId: number;

  @ManyToOne(() => UserLinkType)
  @JoinColumn()
  userLinkType: UserLinkType;

  @ManyToOne(() => UserLinkObjectType)
  @JoinColumn()
  userLinkObjectType: UserLinkObjectType;

  @ManyToOne(() => UserLinkStatus)
  @JoinColumn()
  userLinkStatus: UserLinkStatus;

  @Column({ type: 'timestamptz', nullable: true })
  expirationDate: Date;

  @Column({ nullable: true })
  daysRemaining: number;

  @Column({ type: 'text', nullable: true })
  hash: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @BeforeInsert()
  calculateDaysRemaining() {
    if (this.expirationDate !== undefined) {
      this.daysRemaining = differenceInDays(
        new Date(this.expirationDate),
        new Date(),
      );
    }
  }
}
