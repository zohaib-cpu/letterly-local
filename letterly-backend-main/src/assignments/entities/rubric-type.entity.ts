import {
  Check,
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
import { RubricName } from './rubric-name.entity';
import { Organization } from '../../organizations/entities/organization.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.RUBRIC_TYPE,
})
@Check(`"maxGrade" >= 0 AND "maxGrade" <= 100`)
@Index(
  'lang_rubric_type_rubric_name_organization_UNIQUE',
  ['language', 'rubricType', 'rubricName', 'organization'],
  {
    unique: true,
    where: '"deletedAt" IS NULL',
  },
)
export class RubricType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @ManyToOne(() => RubricName)
  @JoinColumn()
  rubricName: RubricName;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({ default: 25 })
  maxGrade: number;

  @Column({ default: false })
  totalGrade: boolean;

  @Column()
  rubricType: string;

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
