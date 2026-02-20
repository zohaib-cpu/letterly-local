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
  name: DB_TABLES.SUBMISSION_STATUS_TYPE,
})
@Index(
  'lang_submission_status_type_name_UNIQUE',
  ['language', 'submissionStatusTypeName'],
  { unique: true },
)
@Index('lang_text_box_color_UNIQE', ['language', 'textColor', 'boxColor'], {
  unique: true,
})
export class SubmissionStatusType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  submissionStatusTypeName: string;

  @Column({ nullable: true })
  textColor: string;

  @Column({ nullable: true })
  boxColor: string;
}
