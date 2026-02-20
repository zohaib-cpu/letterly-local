import {
  Column,
  DeleteDateColumn,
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
  name: DB_TABLES.ASSIGNMENT_PROGRESS,
})
@Index('lang_progress_UNIQUE', ['language', 'progress'], { unique: true })
export class AssignmentProgress {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  progress: string;

  @Column()
  @Generated('increment')
  order: number;

  @DeleteDateColumn()
  deletedAt: Date;
}
