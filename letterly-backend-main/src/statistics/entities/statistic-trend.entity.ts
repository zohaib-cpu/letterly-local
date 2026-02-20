import { ClassTopic } from 'src/classes/entities/class-topic.entity';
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
import { StatisticTrendItem } from './statistic-trend-item.entity';

@Entity({
  name: DB_TABLES.STATISTIC_TREND,
})
@Index(
  'org_user_trend_item_created_at_UNIQUE',
  ['organization', 'user', 'statisticTrendItem', 'createdAt'],
  { unique: true },
)
export class StatisticTrend {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @ManyToOne(() => ClassTopic, { nullable: true })
  @JoinColumn()
  classTopic?: ClassTopic;

  @ManyToOne(() => StatisticTrendItem)
  @JoinColumn()
  statisticTrendItem: StatisticTrendItem;

  @Column({ type: 'int' })
  intValue: number;

  @Column({ type: 'float' })
  floatValue: number;

  @Column({ type: 'float' })
  percentage: number;

  @Column({ type: 'timestamptz' })
  trendDate: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
