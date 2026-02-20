import {
  Column,
  Entity,
  Generated,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.ASSIGNMENT_ESSAY_TYPE,
})
@Index(
  'lang_assignment_essay_type_UNIQUE',
  ['language', 'assignmentEssayType'],
  {
    unique: true,
  },
)
export class AssignmentEssayType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  assignmentEssayType: string;

  @Column()
  requireSubmission: boolean;

  @Column()
  @Generated('increment')
  order: number;
}
