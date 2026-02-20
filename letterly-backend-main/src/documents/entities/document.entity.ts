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
  OneToMany,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';
import { DocumentBucket } from './document-bucket.entity';
import { ReadingDifficultyLevel } from '../../assignments/entities/reading-difficulty-level.entity';
import { DocumentAccessPermission } from './document-access-permission.entity';
import { DocumentType } from './document-type.entity';
import { DB_TABLES } from '../../config/db-tables';
import { DocumentLink } from './document-link.entity';

@Entity({
  name: DB_TABLES.DOCUMENT,
})
@Index('org_doc_path_UNIQUE', ['organization', 'documentPath'], {
  unique: true,
})
export class Document {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization, { eager: true })
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => DocumentBucket)
  @JoinColumn()
  documentBucket: DocumentBucket;

  @Column({ unique: true })
  documentPath: string;

  @Column({ nullable: true })
  documentMimeType: string;

  @Column({ nullable: true })
  url: string;

  @Column({ nullable: true })
  videoUrl: string;

  @Column({ nullable: true })
  videoId: string;

  @Column({ nullable: true })
  videoAssetId: string;

  @ManyToOne(() => DocumentType)
  @JoinColumn()
  documentType: DocumentType;

  @Column({ default: false })
  published: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  publishedAt: Date;

  @Column({
    type: 'int',
    generatedType: 'STORED',
    asExpression: `CASE WHEN "publishedAt" IS NOT NULL AND "published" = true THEN EXTRACT(YEAR FROM "publishedAt" AT TIME ZONE 'UTC') ELSE NULL END`,
    nullable: true,
  })
  publishedYear: number;

  @Column({
    type: 'int',
    generatedType: 'STORED',
    asExpression: `CASE WHEN "publishedAt" IS NOT NULL AND "published" = true THEN EXTRACT(WEEK FROM "publishedAt" AT TIME ZONE 'UTC') ELSE NULL END`,
    nullable: true,
  })
  publishedWeek: number;

  @ManyToOne(() => Document)
  @JoinColumn()
  picture: Document;

  @ManyToOne(() => ReadingDifficultyLevel)
  @JoinColumn()
  readingDifficultyLevel: ReadingDifficultyLevel;

  @ManyToOne(() => DocumentAccessPermission)
  @JoinColumn()
  documentAccessPermission: DocumentAccessPermission;

  @Column()
  title: string;

  @Column({ default: true })
  isDownloadable: boolean;

  @Column({ default: 0 })
  order: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @OneToMany(() => DocumentLink, (documentLink) => documentLink.document)
  documentLinks: DocumentLink[];
}
