import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  ManyToOne,
  Index,
  CreateDateColumn,
  DeleteDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Language } from '../../languages/entities/language.entity';
import { Organization } from '../../organizations/entities/organization.entity';
import { AttributeDataType } from './attribute-data-type.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.ATTRIBUTE,
})
@Index('org_lang_attr_UNIQUE', ['organization', 'language', 'attributeName'], {
  unique: true,
})
export class Attribute {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  attributeName: string;

  @ManyToOne(() => AttributeDataType)
  @JoinColumn()
  attributeDataType: AttributeDataType;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
