import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Generated,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { Language } from '../../languages/entities/language.entity';
import { Organization } from '../../organizations/entities/organization.entity';
import { ClassCourse } from './class-course.entity';
import { Program } from './program.entity';
import { COURSE_CLASS_SELECTOR } from '../constants/course-class-selector.constant';
import { Document } from '../../documents/entities/document.entity';

@Entity({
  name: DB_TABLES.COURSE,
})
@Index(
  'org_lang_course_name_UNIQUE',
  ['organization', 'language', 'courseName'],
  {
    unique: true,
    where: '"deletedAt" IS NULL',
  },
)
export class Course {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  courseName: string;

  @Column({ nullable: true })
  courseSubName: string;

  @ManyToOne(() => Program)
  @JoinColumn()
  program: Program;

  @ManyToOne(() => Course, { nullable: true })
  @JoinColumn()
  owningCourse: Course;

  @Column({
    nullable: false,
    default: COURSE_CLASS_SELECTOR.SELECT_MORE_THAN_ONE,
    type: 'int',
    enum: COURSE_CLASS_SELECTOR,
  })
  classSelector: COURSE_CLASS_SELECTOR;

  @Column({
    type: 'varchar',
    nullable: true,
    select: false,
    insert: false,
    update: false,
  })
  get classSelectorName(): string {
    return this.classSelector
      ? Object.keys(COURSE_CLASS_SELECTOR)
          .find((key) => COURSE_CLASS_SELECTOR[key] === this.classSelector)
          ?.replace(/_/g, ' ')
          .toLowerCase()
          .replace(/\b\w/g, (char) => char.toUpperCase())
      : null;
  }

  @OneToMany(() => ClassCourse, (classCourse) => classCourse.course)
  classCourses: ClassCourse[];

  @Column({ default: false })
  tutoringSubjects: boolean;

  @Column({ type: 'float' })
  costUSD: number;

  @ManyToOne(() => Document)
  @JoinColumn()
  largePicture: Document;

  @Column()
  subscription: boolean;

  @Column({ type: 'timestamptz', nullable: true })
  subscriptionFrom: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  subscriptionTo: Date | null;

  @Column({ default: true })
  active: boolean;

  @Column({ default: true })
  purchasable: boolean;

  @Column()
  @Generated('increment')
  order: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
