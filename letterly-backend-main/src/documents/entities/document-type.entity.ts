import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';
import { FileExtension } from './file-extension.entity';

@Entity({
  name: DB_TABLES.DOCUMENT_TYPE,
})
@Index('lang_doc_type_name_UNIQUE', ['language', 'documentTypeName'], {
  unique: true,
})
export class DocumentType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column({ unique: true })
  documentTypeName: string;

  @OneToMany(() => FileExtension, (fileExtension) => fileExtension.documentType)
  fileExtensions: FileExtension[];

  @Column()
  contentDisposition: string;

  @Column()
  icon: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
