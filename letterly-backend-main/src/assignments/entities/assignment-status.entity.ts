import {
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Assignment } from './assignment.entity';
import { User } from '../../user/entities/user.entity';
import { AssignmentOverallStatusType } from './assignment-overall-status-type.entity';
import { SubmissionStatusType } from './submission-status-type.entity';
import { DB_TABLES } from '../../config/db-tables';
import { Submission } from './submission.entity';

@Entity({
  name: DB_TABLES.ASSIGNMENT_STATUS,
})
@Index('user_assignment_UNIQUE', ['user', 'assignment'], { unique: true })
export class AssignmentStatus {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @ManyToOne(() => Assignment)
  @JoinColumn()
  assignment: Assignment;

  @ManyToOne(() => Submission, { nullable: true })
  @JoinColumn()
  latestSubmission: Submission;

  @ManyToOne(() => Submission, { nullable: true })
  @JoinColumn()
  latestFeedback: Submission;

  @ManyToOne(() => AssignmentOverallStatusType)
  @JoinColumn()
  assignmentOverallStatusType: AssignmentOverallStatusType;

  @ManyToOne(() => SubmissionStatusType)
  @JoinColumn()
  submissionStatusType: SubmissionStatusType;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
