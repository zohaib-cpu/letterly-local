import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Index,
  JoinColumn,
  ManyToOne,
  UpdateDateColumn,
  CreateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { Language } from '../../languages/entities/language.entity';
import { Organization } from '../../organizations/entities/organization.entity';

@Entity({
  name: DB_TABLES.HOUSEHOLD,
})
@Index('org_household_UNIQUE', ['organization', 'householdName'], {
  unique: true,
})
export class Household {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column({ type: 'varchar', length: 255 })
  householdName: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
