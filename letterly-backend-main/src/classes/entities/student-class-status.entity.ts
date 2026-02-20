import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';
import { Classes } from './classes.entity';
import { StudentProgress } from '../../classes/entities/student-progress.entity';
import { User } from '../../user/entities/user.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.STUDENT_CLASS_STATUS,
})
export class StudentClassStatus {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @ManyToOne(() => Classes)
  @JoinColumn()
  class: Classes;

  @Column({ default: false })
  classClosed: boolean;

  @Column({ default: 0 })
  averageGrade: number;

  @ManyToOne(() => StudentProgress)
  @JoinColumn()
  studentProgress: StudentProgress;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
