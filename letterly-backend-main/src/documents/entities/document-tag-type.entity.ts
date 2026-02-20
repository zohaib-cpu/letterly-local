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
import { Language } from '../../languages/entities/language.entity';
import { DocumentTagTypeScope } from './document-tag-type-scope.entity';
import { AttributeDataType } from '../../user/entities/attribute-data-type.entity';
import { DB_TABLES } from '../../config/db-tables';
import { DocumentTagKeywordType } from './document-tag-keyword-type.entity';
import { DocumentTagFieldType } from './document-tag-field-type.entity';

@Entity({
  name: DB_TABLES.DOCUMENT_TAG_TYPE,
})
@Index('lang_doc_tag_type_name_UNIQUE', ['language', 'documentTagName'], {
  unique: true,
})
export class DocumentTagType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @ManyToOne(() => DocumentTagTypeScope)
  @JoinColumn()
  documentTagTypeScope: DocumentTagTypeScope;

  @Column({ unique: true })
  documentTagName: string;

  @Column({ default: false })
  arrayValue: boolean;

  @ManyToOne(() => AttributeDataType)
  @JoinColumn()
  attributeDataType: AttributeDataType;

  @ManyToOne(() => DocumentTagKeywordType)
  @JoinColumn()
  keywordValue: DocumentTagKeywordType;

  @ManyToOne(() => DocumentTagFieldType)
  @JoinColumn()
  fieldType: DocumentTagFieldType;

  @Column({ type: 'boolean', default: false })
  isRequired: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
