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
  name: DB_TABLES.ASSIGNMENT_TYPE,
})
@Index('lang_assignment_type_UNIQUE', ['language', 'assignmentType'], {
  unique: true,
})
export class AssignmentType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  assignmentType: string;

  @Column()
  requireSubmission: boolean;

  @Column()
  @Generated('increment')
  order: number;
}
