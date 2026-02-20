import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Organization } from './organization.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.CONFIGURATION,
})
export class Configuration {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @OneToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @Column({ type: 'varchar', length: 255, unique: true })
  code: string;

  @Column('jsonb')
  configuration: Record<string, string>;
}
