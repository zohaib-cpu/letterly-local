import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { Prompt } from './prompt.entity';

@Entity({
  name: DB_TABLES.PROMPT_HISTORY,
})
export class PromptHistory {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Prompt)
  @JoinColumn()
  prompt: Prompt;

  @Column()
  system: string;

  @Column()
  message: string;

  @Column()
  response: string;

  // It is not a relation to the submission to avoid problem with deletion
  @Column({ nullable: true })
  submissionId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
