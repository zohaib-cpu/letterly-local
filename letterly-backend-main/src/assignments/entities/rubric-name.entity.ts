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
import { DB_TABLES } from '../../config/db-tables';
import { Organization } from '../../organizations/entities/organization.entity';

@Entity({
  name: DB_TABLES.RUBRIC_NAME,
})
@Index('lang_rubric_name_UNIQUE', ['language', 'rubricName', 'organization'], {
  unique: true,
  where: '"deletedAt" IS NULL',
})
export class RubricName {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @Column({ type: 'varchar' })
  rubricName: string;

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
