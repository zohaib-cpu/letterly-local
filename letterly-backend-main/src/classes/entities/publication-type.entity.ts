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
  name: DB_TABLES.PUBLICATION_TYPE,
})
@Index('lang_publication_type_UNIQUE', ['language', 'publicationType'], {
  unique: true,
})
export class PublicationType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  publicationType: string;
}
