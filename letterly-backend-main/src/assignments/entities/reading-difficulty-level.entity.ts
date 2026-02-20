import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.READING_DIFFICULTY_LEVEL,
})
export class ReadingDifficultyLevel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column()
  level: number;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column({ unique: true })
  description: string;
}
