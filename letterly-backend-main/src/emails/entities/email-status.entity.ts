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
  name: DB_TABLES.EMAIL_STATUS,
})
@Index('lang_email_status_UNIQUE', ['language', 'emailStatus'], {
  unique: true,
})
export class EmailStatus {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  emailStatus: string;

  @Column({ nullable: true })
  textColor: string;

  @Column({ nullable: true })
  boxColor: string;
}
