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
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.ATTRIBUTE_DATA_TYPE,
})
@Index('lang_data_type_UNIQUE', ['language', 'dataTypeName'], { unique: true })
export class AttributeDataType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  dataTypeName: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
