import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { Organization } from '../../organizations/entities/organization.entity';
import { User } from '../../user/entities/user.entity';
import { Assignment } from './assignment.entity';
import { FeedbackGrade } from './feedback-grade.entity';
import { FeedbackKnowledgePoint } from './feedback-knowledge-point.entity';
import { SubmissionStatusType } from './submission-status-type.entity';
import { SubmissionType } from './submission-type.entity';

@Entity({
  name: DB_TABLES.SUBMISSION,
})
@Index(
  'org_assignment_student_submission_type_UNIQUE',
  ['organization', 'assignment', 'student', 'submissionType'],
  {
    unique: true,
    where: `"deletedAt" IS NULL`,
  },
)
export class Submission {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Assignment)
  @JoinColumn()
  assignment: Assignment;

  @ManyToOne(() => User)
  @JoinColumn()
  student: User;

  @ManyToOne(() => SubmissionType)
  @JoinColumn()
  submissionType: SubmissionType;

  @ManyToOne(() => SubmissionStatusType)
  @JoinColumn()
  submissionStatusType: SubmissionStatusType;

  @Column({ type: 'jsonb', nullable: true })
  autosaveContent: Record<string, string>;

  @Column({ type: 'timestamptz' })
  submissionAt: Date;

  @Column({
    type: 'int',
    generatedType: 'STORED',
    asExpression: `CASE WHEN "submissionAt" IS NOT NULL THEN EXTRACT(YEAR FROM "submissionAt" AT TIME ZONE 'UTC') ELSE NULL END`,
    nullable: true,
  })
  submissionYear: number;

  @Column({
    type: 'int',
    generatedType: 'STORED',
    asExpression: `CASE WHEN "submissionAt" IS NOT NULL THEN EXTRACT(WEEK FROM "submissionAt" AT TIME ZONE 'UTC') ELSE NULL END`,
    nullable: true,
  })
  submissionWeek: number;

  @Column({ type: 'timestamptz', nullable: true })
  feedbackDue: Date;

  @Column({ default: false })
  closed: boolean;

  @ManyToOne(() => Submission, { nullable: true })
  @JoinColumn()
  beingProcessed: Submission;

  @Column({ default: false })
  plagiarized: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  plagiarizedDate: Date;

  @Column({ default: false })
  readyToBePublished: boolean;

  @Column({ nullable: true })
  readyToBePublishedNotSet: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  readyToBePublishedAt: Date;

  @Column({ nullable: true })
  publishingDenied: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  publishingDeniedAt: Date;

  @Column({ default: false })
  published: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  publishedAt: Date;

  @Column({ nullable: true })
  notPublished: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  notPublishedAt: Date;

  @Column({ type: 'boolean', default: false })
  processing: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  processingStartedAt: Date;

  @Column({ type: 'boolean', default: false })
  feedbackComplete: boolean;

  @Column({ type: 'int', default: 0 })
  processingAttempts: number;

  @OneToMany(() => FeedbackKnowledgePoint, (fkp) => fkp.submission, {
    nullable: true,
  })
  feedbackKnowledgePoints?: FeedbackKnowledgePoint[];

  @OneToMany(() => FeedbackGrade, (fg) => fg.submission, { nullable: true })
  feedbackGrades?: FeedbackGrade[];

  @Column({ type: 'text', nullable: true })
  internalNotes?: string;

  @Column({ type: 'text', nullable: true })
  feedbackText?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
