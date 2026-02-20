import {
  Check,
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { KnowledgePoint } from './knowledge-point.entity';
import { FeedbackKnowledgePointSource } from './feedback-knowledge-point-source.entity';
import { Submission } from './submission.entity';
import { FeedbackType } from './feedback-type.entity';
import { Assignment } from './assignment.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.FEEDBACK_KNOWLEDGE_POINT,
})
@Check(`"grade" >= 0 AND "grade" <= 10`)
@Index(
  'submission_knowledge_point_source_sequence_paragraph_UNIQUE',
  [
    'submission',
    'knowledgePoint',
    'feedbackKnowledgePointSource',
    'sequenceOfText',
    'paragraphNumber',
  ],
  {
    unique: true,
  },
)
export class FeedbackKnowledgePoint {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Assignment)
  @JoinColumn()
  assignment: Assignment;

  @ManyToOne(() => KnowledgePoint)
  @JoinColumn()
  knowledgePoint: KnowledgePoint;

  @ManyToOne(() => Submission)
  @JoinColumn()
  submission: Submission;

  @ManyToOne(() => FeedbackType)
  @JoinColumn()
  feedbackType: FeedbackType;

  @ManyToOne(() => FeedbackKnowledgePointSource)
  @JoinColumn()
  feedbackKnowledgePointSource: FeedbackKnowledgePointSource;

  @Column()
  feedback: string;

  @Column()
  sequenceOfText: string;

  @Column()
  paragraphNumber: number;

  @Column()
  grade: number;
}
