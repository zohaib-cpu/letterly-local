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
import { ClassTopic } from './class-topic.entity';
import { StudentProgress } from './student-progress.entity';
import { User } from '../../user/entities/user.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.STUDENT_LESSON_STATUS,
})
export class StudentLessonStatus {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @ManyToOne(() => ClassTopic)
  @JoinColumn()
  classTopic: ClassTopic;

  @Column({ default: false })
  lessonClosed: boolean;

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
