import {
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DocumentLinkStatusType } from './document-link-status-type.entity';
import { User } from '../../user/entities/user.entity';
import { DB_TABLES } from '../../config/db-tables';
import { DocumentLink } from './document-link.entity';

@Entity({
  name: DB_TABLES.DOCUMENT_LINK_STATUS,
})
@Index(
  'doc_doc_link_status_type_UNIQUE',
  ['documentLink', 'documentLinkStatusType'],
  {
    unique: true,
  },
)
export class DocumentLinkStatus {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => DocumentLink)
  @JoinColumn()
  documentLink: DocumentLink;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @ManyToOne(() => DocumentLinkStatusType)
  @JoinColumn()
  documentLinkStatusType: DocumentLinkStatusType;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
