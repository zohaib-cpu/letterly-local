import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Country } from './country.entity';
import { City } from './city.entity';
import { PostalCode } from './postal-code.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.STATE_PROVINCE,
})
export class StateProvince {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  stateName: string;

  @ManyToOne(() => Country)
  @JoinColumn()
  country: Country;

  @OneToMany(() => City, (city) => city.stateProvince)
  cities: City[];

  @OneToMany(() => PostalCode, (postalCode) => postalCode.stateProvince)
  postalCodes: PostalCode[];
}
