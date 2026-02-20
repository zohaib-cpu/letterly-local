import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.DOCUMENT_TAG_TYPE_SCOPE,
})
@Index('doc_tag_type_scope_UNIQUE', ['documentTagTypeScope'], {
  unique: true,
})
export class DocumentTagTypeScope {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({ unique: true })
  documentTagTypeScope: string;
}
