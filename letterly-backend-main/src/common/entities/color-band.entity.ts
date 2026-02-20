import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.COLOR_BAND,
})
@Index('from_to_number_UNIQUE', ['from', 'to', 'number'], { unique: true })
export class ColorBand {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({ nullable: true })
  textColor: string;

  @Column({ nullable: true })
  boxColor: string;

  @Column()
  from: number;

  @Column()
  to: number;

  @Column()
  number: number;
}
