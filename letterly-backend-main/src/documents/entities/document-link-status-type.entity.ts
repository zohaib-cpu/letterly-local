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
  name: DB_TABLES.DOCUMENT_LINK_STATUS_TYPE,
})
@Index(
  'lang_doc_link_status_type_UNIQUE',
  ['language', 'documentLinkStatusType'],
  {
    unique: true,
  },
)
export class DocumentLinkStatusType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column({ unique: true })
  documentLinkStatusType: string;
}
