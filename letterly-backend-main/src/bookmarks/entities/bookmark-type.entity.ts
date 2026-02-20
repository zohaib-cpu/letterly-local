import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { BOOKMARK_TYPE } from '../constants/bookmark-type.constant';
import { Language } from '../../languages/entities/language.entity';

@Entity({
  name: DB_TABLES.BOOKMARK_TYPE,
})
export class BookmarkType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column({ default: BOOKMARK_TYPE.OTHER })
  bookmarkType: string;
}
