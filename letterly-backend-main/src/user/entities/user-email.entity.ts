import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.USER_EMAIL,
})
export class UserEmail {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({})
  email: string;

  @Column({
    default: false,
  })
  validated: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
