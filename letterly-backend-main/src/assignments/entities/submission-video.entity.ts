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
import { Submission } from './submission.entity';

@Entity({
  name: DB_TABLES.SUBMISSION_VIDEO,
})
@Index('IDX_submission_video_submissionId', ['submissionId'])
@Index('IDX_submission_video_muxAssetId', ['muxAssetId'])
@Index('IDX_submission_video_createdAt', ['createdAt'])
export class SubmissionVideo {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Submission)
  @JoinColumn()
  submission: Submission;

  @Column({ type: 'bigint' })
  submissionId: number;

  @Column({ type: 'varchar' })
  muxAssetId: string;

  @Column({ type: 'varchar' })
  muxPlaybackId: string;

  @Column({ type: 'varchar', nullable: true })
  fileName: string;

  @Column({ type: 'int', nullable: true })
  fileSize: number;

  @Column({ type: 'int', nullable: true })
  duration: number;

  @Column({ type: 'jsonb', nullable: true })
  videoMetadata: Record<string, any>;

  @Column({ type: 'boolean', default: false })
  aiProcessed: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  aiProcessedAt: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
