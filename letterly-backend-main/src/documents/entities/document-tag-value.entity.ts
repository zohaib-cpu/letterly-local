import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Generated,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Language } from '../../languages/entities/language.entity';
import { DocumentTagType } from './document-tag-type.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.DOCUMENT_TAG_VALUE,
})
@Index('lang_order_tag_name_UNIQUE', ['language', 'order', 'documentTagType'], {
  unique: true,
})
export class DocumentTagValue {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @ManyToOne(() => DocumentTagType)
  @JoinColumn()
  documentTagType: DocumentTagType;

  @Column({ type: 'varchar', length: 255 })
  documentTagValue: string;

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
