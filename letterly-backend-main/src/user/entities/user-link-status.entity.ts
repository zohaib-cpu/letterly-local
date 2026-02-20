import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.USER_LINK_STATUS,
})
export class UserLinkStatus {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column()
  status: string;
}
