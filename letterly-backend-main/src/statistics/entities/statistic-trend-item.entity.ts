import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { Organization } from '../../organizations/entities/organization.entity';
import { User } from '../../user/entities/user.entity';

@Entity({
  name: DB_TABLES.STATISTIC_TREND_ITEM,
})
@Index('org_created_at_UNIQUE', ['organization', 'createdAt'], {
  unique: true,
})
export class StatisticTrendItem {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => User)
  @JoinColumn()
  student: User;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column()
  statisticTrendItem: string;

  @Column()
  numberRollingPeriod: number;

  @Column()
  numberRollingPeriodDefinition: string;

  @Column()
  dateType: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
