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
  name: DB_TABLES.SUBMISSION_TYPE_USAGE_TYPE,
})
@Index(
  'lang_submission_type_usage_name_UNIQUE',
  ['language', 'submissionTypeUsageName'],
  {
    unique: true,
  },
)
export class SubmissionTypeUsageType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column({ unique: true })
  submissionTypeUsageName: string;
}
