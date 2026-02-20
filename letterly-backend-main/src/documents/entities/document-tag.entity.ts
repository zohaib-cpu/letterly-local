import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DocumentTagType } from './document-tag-type.entity';
import { DocumentLinkIdType } from './document-link-id-type.entity';
import { User } from '../../user/entities/user.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.DOCUMENT_TAG,
})
@Index('doc_tag_type_owner_UNIQUE', ['documentTagType', 'ownerId'], {
  unique: true,
})
export class DocumentTag {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => DocumentTagType)
  @JoinColumn()
  documentTagType: DocumentTagType;

  @ManyToOne(() => DocumentLinkIdType)
  @JoinColumn()
  documentLinkIdType: DocumentLinkIdType;

  @Column({ type: 'bigint' })
  ownerId: number;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @Column({ type: 'varchar', length: 255, nullable: true })
  metaDataValue: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
