import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { UserType } from './user-type.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.SERVICE_PROVIDER,
})
export class ServiceProvider {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({ unique: true })
  providerName: string;

  @Column()
  userAttributeMatchDefinition: string;

  @Column()
  providerAttributeMatchDefinition: string;

  @OneToOne(() => UserType)
  @JoinColumn()
  userType: UserType;
}
