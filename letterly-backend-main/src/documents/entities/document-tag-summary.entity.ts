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
import { Organization } from '../../organizations/entities/organization.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.DOCUMENT_TAG_SUMMARY,
})
@Index('org_doc_tag_type_UNIQUE', ['organization', 'documentTagType'], {
  unique: true,
})
export class DocumentTagSummary {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @Column({ type: 'int' })
  year: number;

  @Column({ type: 'int' })
  month: number;

  @ManyToOne(() => DocumentTagType)
  @JoinColumn()
  documentTagType: DocumentTagType;

  @Column({ type: 'int' })
  count: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
