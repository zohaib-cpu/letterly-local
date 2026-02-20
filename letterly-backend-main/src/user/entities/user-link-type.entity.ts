import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { UserRelationshipType } from './user-relationship-type.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.USER_LINK_TYPE,
})
export class UserLinkType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({ unique: true })
  userLinkType: string;

  @OneToOne(() => UserRelationshipType)
  @JoinColumn()
  relationshipType: UserRelationshipType;

  @Column({ default: false })
  householdMember: boolean;

  @Column()
  description: string;
}
