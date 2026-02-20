import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { StateProvince } from './state-province.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.POSTAL_CODE,
})
export class PostalCode {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => StateProvince)
  @JoinColumn()
  stateProvince: StateProvince;

  @Column({ type: 'varchar', length: 255, unique: true })
  postalCode: string;
}
