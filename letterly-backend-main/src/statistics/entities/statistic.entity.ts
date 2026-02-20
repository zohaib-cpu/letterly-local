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
import { ClassTopic } from '../../classes/entities/class-topic.entity';
import { DB_TABLES } from '../../config/db-tables';
import { Organization } from '../../organizations/entities/organization.entity';
import { User } from '../../user/entities/user.entity';

@Entity({
  name: DB_TABLES.STATISTIC,
})
@Index(
  'org_student_class_topic_created_at_UNIQUE',
  ['organization', 'student', 'classTopic', 'createdAt'],
  {
    unique: true,
  },
)
export class Statistic {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => User)
  @JoinColumn()
  student: User;

  @ManyToOne(() => ClassTopic, { nullable: true })
  @JoinColumn()
  classTopic?: ClassTopic;

  @Column()
  numberAssignments: number;

  @Column()
  numberArticlesPublished: number;

  @Column()
  averageGrade: number;

  @Column()
  wordWritten: number;

  @Column()
  timeSpentStudying: number;

  @Column()
  assignmentsOnTimePercentage: number;

  @Column()
  skillImproved: number;

  @Column()
  feedbackRevisedPercentage: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
