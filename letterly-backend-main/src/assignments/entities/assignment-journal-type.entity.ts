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
  name: DB_TABLES.ASSIGNMENT_JOURNAL_TYPE,
})
@Index(
  'lang_assignment_journal_type_UNIQUE',
  ['language', 'assignmentJournalType'],
  {
    unique: true,
  },
)
export class AssignmentJournalType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  assignmentJournalType: string;
}
