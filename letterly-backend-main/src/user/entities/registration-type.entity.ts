import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  Index,
  ManyToOne,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { Organization } from '../../organizations/entities/organization.entity';

@Entity({
  name: DB_TABLES.REGISTRATION_TYPE,
})
@Index('registration_type_UNIQUE', ['organization', 'registrationType'], {
  unique: true,
})
export class RegistrationType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column()
  registrationType: string;
}
