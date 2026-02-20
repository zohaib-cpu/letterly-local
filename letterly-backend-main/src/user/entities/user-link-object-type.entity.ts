import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.USER_LINK_OBJECT_TYPE,
})
export class UserLinkObjectType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({ type: 'varchar', length: 255 })
  objectType: string;
}
