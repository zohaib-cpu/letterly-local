import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  OneToOne,
  Index,
} from 'typeorm';
import { ServiceProvider } from './service-provider.entity';
import { User } from './user.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.SERVICE_PROVIDER_USER,
})
@Index('sp_user_UNIQUE', ['serviceProvider', 'user'], { unique: true })
export class ServiceProviderUser {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @OneToOne(() => ServiceProvider)
  @JoinColumn()
  serviceProvider: ServiceProvider;

  @OneToOne(() => User)
  @JoinColumn()
  user: User;

  @Column()
  json: string;
}
