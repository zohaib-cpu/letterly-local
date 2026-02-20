import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { Organization } from './organization.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.ORGANIZATION_CATEGORY,
})
export class OrganizationCategory {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column()
  organizationCategoryName: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @OneToMany(
    () => Organization,
    (organization) => organization.organizationCategory,
  )
  organizations: Organization[];
}
