import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  Index,
  CreateDateColumn,
  UpdateDateColumn,
  Generated,
  JoinColumn,
  ManyToOne,
} from 'typeorm';
import { User } from './user.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.USER_EDUCATIONAL_BACKGROUND,
})
@Index('user_educational_school_UNIQUE', ['user', 'educationalSchool'], {
  unique: true,
})
export class UserEducationalBackground {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @Column()
  @Generated('increment')
  order: number;

  @Column()
  educationalSchool: string;

  @Column()
  graduationYear: number;

  @Column({ nullable: true })
  ageResources: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
