import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  JoinColumn,
  ManyToOne,
  Index,
} from 'typeorm';
import { StateProvince } from './state-province.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.COUNTRY,
})
@Index('lang_country_name_UNIQUE', ['language', 'countryName'], {
  unique: true,
})
@Index('lang_country_code_UNIQUE', ['language', 'countryCode'], {
  unique: true,
})
export class Country {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column({ type: 'varchar', length: 255 })
  countryName: string;

  @Column({ type: 'varchar', length: 255 })
  countryCode: string;

  @OneToMany(() => StateProvince, (stateProvince) => stateProvince.country)
  stateProvinces: StateProvince[];
}
