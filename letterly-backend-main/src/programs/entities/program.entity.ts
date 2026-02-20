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
import { Organization } from '../../organizations/entities/organization.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';
import { Course } from './course.entity';

@Entity({
  name: DB_TABLES.PROGRAM,
})
@Index(
  'org_lang_program_name_UNIQUE',
  ['organization', 'language', 'programName'],
  {
    unique: true,
    where: '"deletedAt" IS NULL',
  },
)
export class Program {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @OneToMany(() => Course, (course) => course.program)
  courses: Course[];

  @Column()
  programName: string;

  @Column({ type: 'float' })
  costUSD: number;

  @Column()
  subscription: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  subscriptionFrom: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  subscriptionTo: Date | null;

  @Column({ default: true })
  purchasable: boolean;

  @Column({ default: 0 })
  order: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
