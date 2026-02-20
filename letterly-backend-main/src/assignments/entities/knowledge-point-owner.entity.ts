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
import { KnowledgePoint } from './knowledge-point.entity';
import { Assignment } from './assignment.entity';
import { ClassTopic } from '../../classes/entities/class-topic.entity';
import { DB_TABLES } from '../../config/db-tables';
import { Organization } from '../../organizations/entities/organization.entity';
import { Classes } from '../../classes/entities/classes.entity';

@Entity({
  name: DB_TABLES.KNOWLEDGE_POINT_OWNER,
})
@Index(
  'knowledge_point_owner_UNIQUE',
  ['knowledgePoint', 'assignment', 'classTopic', 'organization', 'class'],
  {
    unique: true,
  },
)
export class KnowledgePointOwner {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => KnowledgePoint)
  @JoinColumn()
  knowledgePoint: KnowledgePoint;

  @ManyToOne(() => Assignment, { nullable: true })
  @JoinColumn()
  assignment: Assignment;

  @ManyToOne(() => ClassTopic, { nullable: true })
  @JoinColumn()
  classTopic: ClassTopic;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Classes)
  @JoinColumn()
  class: Classes;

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
