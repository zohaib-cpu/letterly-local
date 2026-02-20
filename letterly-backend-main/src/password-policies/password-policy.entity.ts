import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { DB_TABLES } from '../config/db-tables';
import { UserType } from '../user/entities/user-type.entity';

@Entity({
  name: DB_TABLES.PASSWORD_POLICY,
})
export class PasswordPolicy {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  description: string;

  @OneToOne(() => UserType, { nullable: false })
  @JoinColumn({ name: 'userTypeId' })
  userType: UserType;

  @Column({ type: 'bigint', nullable: false })
  userTypeId: number;

  @Column({ type: 'int', default: 8, nullable: false })
  minLength: number;

  @Column({ type: 'int', default: 128, nullable: true })
  maxLength: number;

  @Column({ type: 'int', default: 1, nullable: false })
  minLowerCase: number;

  @Column({ type: 'int', default: 1, nullable: false })
  minUpperCase: number;

  @Column({ type: 'int', nullable: true })
  minNumbers: number;

  @Column({ type: 'int', nullable: true })
  minSpecialCharacters: number;
}
