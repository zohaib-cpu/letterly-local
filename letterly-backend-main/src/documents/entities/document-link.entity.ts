import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Generated,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DocumentLinkIdType } from './document-link-id-type.entity';
import { Document } from './document.entity';
import { DB_TABLES } from '../../config/db-tables';
import { DocumentLinkStatus } from './document-link-status.entity';

@Entity({
  name: DB_TABLES.DOCUMENT_LINK,
})
@Index(
  'doc_doc_link_id_type_UNIQUE',
  ['document', 'documentLinkIdType', 'ownerId'],
  {
    unique: true,
  },
)
export class DocumentLink {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Document, (document) => document.documentLinks)
  document: Document;

  @ManyToOne(() => DocumentLinkIdType)
  @JoinColumn()
  documentLinkIdType: DocumentLinkIdType;

  @OneToMany(
    () => DocumentLinkStatus,
    (documentLinkStatus) => documentLinkStatus.documentLink,
  )
  documentLinkStatuses: DocumentLinkStatus[];

  @Column({ type: 'bigint' })
  ownerId: number;

  @Column({ nullable: true })
  title: string;

  @Column()
  @Generated('increment')
  order: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
