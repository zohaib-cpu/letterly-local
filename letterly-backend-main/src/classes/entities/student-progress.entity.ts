import {
  Column,
  Entity,
  Generated,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.STUDENT_PROGRESS,
})
@Index(
  'org_lang_student_progress_UNIQUE',
  ['organization', 'language', 'progress'],
  {
    unique: true,
  },
)
export class StudentProgress {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  progress: string;

  @Column()
  @Generated('increment')
  order: number;
}
