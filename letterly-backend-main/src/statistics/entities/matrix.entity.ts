import { ClassTopic } from 'src/classes/entities/class-topic.entity';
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
import { KnowledgePoint } from '../../assignments/entities/knowledge-point.entity';
import { ColorBand } from '../../common/entities/color-band.entity';
import { DB_TABLES } from '../../config/db-tables';
import { Organization } from '../../organizations/entities/organization.entity';
import { User } from '../../user/entities/user.entity';

@Entity({
  name: DB_TABLES.MATRIX,
})
@Index(
  'org_student_class_topic_knowledge_point_created_at_UNIQUE',
  ['organization', 'student', 'classTopic', 'knowledgePoint', 'createdAt'],
  { unique: true },
)
export class Matrix {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => User)
  @JoinColumn()
  student: User;

  @ManyToOne(() => ClassTopic, { nullable: true })
  @JoinColumn()
  classTopic?: ClassTopic;

  @ManyToOne(() => KnowledgePoint)
  @JoinColumn()
  knowledgePoint: KnowledgePoint;

  @ManyToOne(() => ColorBand)
  @JoinColumn()
  colorBand: ColorBand;

  @Column()
  percentage: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
