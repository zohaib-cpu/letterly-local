import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.FEEDBACK_KNOWLEDGE_POINT_SOURCE,
})
@Index(
  'lang_feedback_knowledge_point_source_UNIQUE',
  ['language', 'feedbackKnowledgePointSource'],
  { unique: true },
)
@Index('feedback_knowledge_point_source_code_UNIQUE', ['code'], {
  unique: true,
})
export class FeedbackKnowledgePointSource {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column({ type: 'varchar', length: 255 })
  feedbackKnowledgePointSource: string;
}
