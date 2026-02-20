import {
  AfterLoad,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ClassTopic } from '../../classes/entities/class-topic.entity';
import { AssignmentType } from './assignment-type.entity';
import { AssignmentClassification } from './assignment-classification.entity';
import { ReadingDifficultyLevel } from './reading-difficulty-level.entity';
import { RubricName } from './rubric-name.entity';
import { Document } from '../../documents/entities/document.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';
import { AssignmentStatus } from './assignment-status.entity';
import { AssignmentEssayType } from './assignment-essay-type.entity';
import { AssignmentJournalType } from './assignment-journal-type.entity';
import { AssignmentWritingPromptType } from './assignment-writing-prompt-type.entity';

@Entity({
  name: DB_TABLES.ASSIGNMENT,
})
export class Assignment {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @ManyToOne(() => ClassTopic)
  @JoinColumn()
  classTopic: ClassTopic;

  @ManyToOne(() => AssignmentType)
  @JoinColumn()
  assignmentType: AssignmentType;

  @ManyToOne(() => AssignmentClassification)
  @JoinColumn()
  assignmentClassification: AssignmentClassification;

  @Column()
  assignmentName: string;

  @Column()
  assignmentInstructions: string;

  @Column({ nullable: true })
  assignmentDescription?: string;

  @Column({ type: 'timestamptz' })
  lastSave: Date;

  @OneToOne(
    () => AssignmentStatus,
    (assignmentStatus) => assignmentStatus.assignment,
  )
  assignmentStatus: AssignmentStatus;

  @CreateDateColumn()
  createdAt: Date;

  @Column({
    type: 'int',
    generatedType: 'STORED',
    asExpression: `CASE WHEN "createdAt" IS NOT NULL THEN EXTRACT(YEAR FROM "createdAt") ELSE NULL END`,
    nullable: true,
  })
  createdYear: number;

  @Column({
    type: 'int',
    generatedType: 'STORED',
    asExpression: `CASE WHEN "createdAt" IS NOT NULL THEN EXTRACT(WEEK FROM "createdAt") ELSE NULL END`,
    nullable: true,
  })
  createdWeek: number;

  @Column({ type: 'timestamptz' })
  dueDate: Date;

  @Column({ type: 'int', nullable: true })
  dueDateWeek: number;

  @ManyToOne(() => Document, { nullable: true })
  @JoinColumn()
  picture: Document;

  @ManyToOne(() => ReadingDifficultyLevel)
  @JoinColumn()
  readingDifficultyLevel: ReadingDifficultyLevel;

  @ManyToOne(() => RubricName, { nullable: true })
  @JoinColumn()
  rubricName?: RubricName;

  @Column()
  maxRounds: number;

  @Column({ default: true })
  publishingAllowed: boolean;

  @Column()
  turnAroundTime: number;

  @Column({ default: 0 })
  order: number;

  @Column({ default: true })
  active: boolean;

  @Column({ default: true })
  draft: boolean;

  @Column({ default: false })
  isFree: boolean;

  @Column({ type: 'boolean', default: false, nullable: false })
  isSubscriptionProgram: boolean;

  // LA-737 - Word limits for the essay type - minimum
  @Column({ default: 100 })
  essayWordLimitMin: number;

  // LA-737 - Word limits for the essay type - maximum
  @Column({ default: 2000 })
  essayWordLimitMax: number;

  @ManyToOne(() => AssignmentEssayType, { nullable: true })
  @JoinColumn()
  assignmentEssayType: AssignmentEssayType;

  @ManyToOne(() => AssignmentJournalType, { nullable: true })
  @JoinColumn()
  assignmentJournalType: AssignmentJournalType;

  @ManyToOne(() => AssignmentWritingPromptType, { nullable: true })
  @JoinColumn()
  assignmentWritingPromptType: AssignmentWritingPromptType;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  bookmarkId?: number | null;

  @AfterLoad()
  getBookmarkId() {
    this.bookmarkId = this?.bookmarkId || null;
  }
}
