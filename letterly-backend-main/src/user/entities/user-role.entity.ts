import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { UserRoleType } from './user-role-type.entity';
import { User } from './user.entity';

@Entity({
  name: DB_TABLES.USER_ROLE,
})
@Index('user_role_type_sort_idx', ['user', 'userRoleType'])
@Index('user_id_user_role_type_id_UNIQUE', ['user', 'userRoleType'], {
  unique: true,
})
export class UserRole {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => UserRoleType)
  @JoinColumn()
  userRoleType: UserRoleType;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @Column({ nullable: true })
  contextId?: string;

  @ManyToOne(() => User)
  @JoinColumn()
  creationUser: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
