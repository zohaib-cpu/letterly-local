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
import { SubmissionVideo } from './submission-video.entity';
import { User } from '../../user/entities/user.entity';
import { KnowledgePoint } from './knowledge-point.entity';

@Entity({
  name: DB_TABLES.VIDEO_COMMENT,
})
@Index('IDX_video_comment_submissionVideoId', ['submissionVideoId'])
@Index('IDX_video_comment_authorId', ['authorId'])
@Index('IDX_video_comment_timestamp', ['timestamp'])
@Index('IDX_video_comment_parentCommentId', ['parentCommentId'])
export class VideoComment {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => SubmissionVideo)
  @JoinColumn()
  submissionVideo: SubmissionVideo;

  @Column({ type: 'bigint' })
  submissionVideoId: number;

  @ManyToOne(() => User)
  @JoinColumn()
  author: User;

  @Column({ type: 'bigint' })
  authorId: number;

  @ManyToOne(() => KnowledgePoint, { nullable: true })
  @JoinColumn()
  knowledgePoint: KnowledgePoint;

  @Column({ type: 'bigint', nullable: true })
  knowledgePointId: number;

  // Reply thread support
  @ManyToOne(() => VideoComment, { nullable: true })
  @JoinColumn({ name: 'parentCommentId' })
  parentComment: VideoComment;

  @Column({ type: 'bigint', nullable: true, name: 'parentCommentId' })
  parentCommentId: number;

  @Column({ type: 'boolean', default: false, name: 'isStudentComment' })
  isStudentComment: boolean;

  @Column({ type: 'int', nullable: true })
  timestamp: number; // seconds in video

  @Column({ type: 'varchar' })
  comment: string;

  @Column({ type: 'varchar', nullable: true })
  muxReplyAssetId: string; // future video reply

  @Column({ type: 'varchar', nullable: true })
  muxReplyPlaybackId: string; // future video reply

  @Column({ type: 'boolean', default: false })
  isAIGenerated: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
