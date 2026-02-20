import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.LANGUAGE,
})
export class Language {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({
    type: 'boolean',
    default: false,
  })
  applicationSupportsLanguage: boolean;

  @Column({
    type: 'varchar',
    unique: true,
  })
  languageName: string;

  @Column({
    type: 'varchar',
    unique: true,
  })
  languageCode: string;
}
