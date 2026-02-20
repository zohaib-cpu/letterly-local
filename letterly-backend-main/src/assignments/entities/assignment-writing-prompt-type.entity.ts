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
  name: DB_TABLES.ASSIGNMENT_WRITING_PROMPT_TYPE,
})
@Index(
  'lang_assignment_writing_prompt_type_UNIQUE',
  ['language', 'assignmentWritingPromptType'],
  {
    unique: true,
  },
)
export class AssignmentWritingPromptType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  assignmentWritingPromptType: string;
}
