import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { SubmissionTypeUsageType } from './submission-type-usage-type.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.SUBMISSION_TYPE,
})
@Index(
  'lang_sub_type_name_IDX_UNIQUE',
  ['language', 'submissionTypeUsageType', 'submissionTypeName'],
  {
    unique: true,
  },
)
export class SubmissionType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => SubmissionTypeUsageType)
  @JoinColumn()
  submissionTypeUsageType: SubmissionTypeUsageType;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  submissionTypeName: string;

  @Column({ type: 'int', default: 1 })
  round: number;
}
