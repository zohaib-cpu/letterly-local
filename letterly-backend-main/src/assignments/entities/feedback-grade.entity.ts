import {
  Check,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Generated,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Submission } from './submission.entity';
import { RubricType } from './rubric-type.entity';
import { Organization } from '../../organizations/entities/organization.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.FEEDBACK_GRADE,
})
@Index('rubric_type_submission_UNIQUE', ['rubricType', 'submission'], {
  unique: true,
})
@Check(`"grade" >= 0 AND "grade" <= 100`)
export class FeedbackGrade {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => RubricType)
  @JoinColumn()
  rubricType: RubricType;

  @ManyToOne(() => Submission)
  @JoinColumn()
  submission: Submission;

  @Column()
  grade: number;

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
