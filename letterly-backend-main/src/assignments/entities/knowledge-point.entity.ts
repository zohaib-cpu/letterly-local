import {
  Column,
  DeleteDateColumn,
  CreateDateColumn,
  Entity,
  Generated,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { KnowledgePointClassification } from './knowledge-point-classification.entity';
import { Language } from '../../languages/entities/language.entity';
import { Organization } from '../../organizations/entities/organization.entity';
import { DB_TABLES } from '../../config/db-tables';
import { KnowledgePointOwner } from './knowledge-point-owner.entity';

@Entity({
  name: DB_TABLES.KNOWLEDGE_POINT,
})
@Index(
  'lang_knowledge_point_classification_knowledge_point_name_UNIQUE',
  [
    'organization',
    'language',
    'knowledgePointClassification',
    'knowledgePointName',
  ],
  {
    unique: true,
  },
)
export class KnowledgePoint {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => KnowledgePointClassification)
  @JoinColumn()
  knowledgePointClassification: KnowledgePointClassification;

  @OneToMany(() => KnowledgePointOwner, (owner) => owner.knowledgePoint)
  knowledgePointOwners: KnowledgePointOwner[];

  @Column()
  knowledgePointName: string;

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
