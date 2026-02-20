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
import { Organization } from '../../organizations/entities/organization.entity';
import { Document } from './document.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.DOCUMENT_COMMENT_SUMMARY,
})
@Index(
  'org_doc_year_month_creation_comment_UNIQUE',
  ['organization', 'document', 'year', 'month', 'createdAt', 'comment'],
  {
    unique: true,
  },
)
export class DocumentCommentSummary {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @Column({ type: 'int' })
  year: number;

  @Column({ type: 'int' })
  month: number;

  @ManyToOne(() => Document)
  @JoinColumn()
  document: Document;

  @Column({ type: 'varchar' })
  comment: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
