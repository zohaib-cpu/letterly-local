import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.GROUP_NUMBER,
})
export class GroupNumber {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  groupNumber: string;
}
