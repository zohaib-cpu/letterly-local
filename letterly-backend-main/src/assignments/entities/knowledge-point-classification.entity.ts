import {
  Column,
  Entity,
  Generated,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  DeleteDateColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.KNOWLEDGE_POINT_CLASSIFICATION,
})
@Index(
  'lang_knowledge_point_classification_name_UNIQUE',
  ['language', 'knowledgePointClassificationName'],
  {
    unique: true,
  },
)
export class KnowledgePointClassification {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  knowledgePointClassificationName: string;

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
