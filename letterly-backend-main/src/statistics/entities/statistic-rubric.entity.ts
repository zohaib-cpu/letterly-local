import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { RubricType } from '../../assignments/entities/rubric-type.entity';
import { DB_TABLES } from '../../config/db-tables';
import { Organization } from '../../organizations/entities/organization.entity';
import { Statistic } from './statistic.entity';

@Entity({
  name: DB_TABLES.STATISTIC_RUBRIC,
})
@Index(
  'org_statistic_rubric_type_UNIQUE',
  ['organization', 'statistic', 'rubricType'],
  { unique: true },
)
export class StatisticRubric {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Statistic, { onDelete: 'CASCADE' })
  @JoinColumn()
  statistic: Statistic;

  @ManyToOne(() => RubricType)
  @JoinColumn()
  rubricType: RubricType;

  @Column({ type: 'float' })
  averageFloat: number;

  @Column({ type: 'float' })
  lastGrade: number;
}
