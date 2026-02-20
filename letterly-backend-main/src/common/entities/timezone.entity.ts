import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.TIMEZONE,
})
@Index('timezone_code_UNIQUE', ['code'], {
  unique: true,
})
@Index('timezone_name_UNIQUE', ['timeZoneName'], {
  unique: true,
})
export class TimeZone {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({ type: 'boolean' })
  daylightSavingsTime: boolean;

  @Column({ type: 'varchar', length: 255 })
  timeZoneName: string;

  @Column({ type: 'boolean', default: false })
  active: boolean;

  @Column({ type: 'boolean', default: false })
  defaultTZ: boolean;
}
