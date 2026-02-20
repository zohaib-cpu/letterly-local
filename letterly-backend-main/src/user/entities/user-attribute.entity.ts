import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  ManyToOne,
  Index,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';
import { User } from './user.entity';
import { Attribute } from './attribute.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.USER_ATTRIBUTE,
})
@Index('org_user_attr_UNIQUE', ['organization', 'user', 'attribute'], {
  unique: true,
})
export class UserAttribute {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @ManyToOne(() => Attribute)
  @JoinColumn()
  attribute: Attribute;

  @Column()
  value: string;
}
