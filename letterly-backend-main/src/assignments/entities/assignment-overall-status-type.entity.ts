import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.ASSIGNMENT_OVERALL_STATUS_TYPE,
})
@Index(
  'assignment_overall_status_type_language_display_text_index',
  ['language', 'displayText'],
  { unique: true },
)
@Index(
  'assignment_overall_status_type_language_order_index',
  ['language', 'order'],
  { unique: true },
)
@Index(
  'lang_assignment_overall_status_UNIQUE',
  ['language', 'assignmentOverallStatus'],
  { unique: true },
)
export class AssignmentOverallStatusType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  assignmentOverallStatus: string;

  @Column({ nullable: true })
  textColor: string;

  @Column({ nullable: true })
  boxColor: string;

  @Column({ unique: true })
  displayText: string;

  @Column()
  order: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
