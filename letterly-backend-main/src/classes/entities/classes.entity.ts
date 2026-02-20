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
  BeforeInsert,
  BeforeUpdate,
  AfterLoad,
  OneToMany,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';
import { ClassType } from './class-type.entity';
import { Document } from '../../documents/entities/document.entity';
import { RubricName } from '../../assignments/entities/rubric-name.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';
import { User } from '../../user/entities/user.entity';
import { ClassTopic } from './class-topic.entity';
import { Course } from '../../programs/entities/course.entity';

@Entity({
  name: DB_TABLES.CLASS,
  orderBy: {
    order: 'ASC',
  },
})
@Index('org_class_name_UNIQUE', ['organization', 'className'], {
  unique: true,
  where: '"deletedAt" IS NULL',
})
export class Classes {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @Column()
  className: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'text', nullable: true })
  classOverview?: string;

  @Column({ type: 'text', array: true, nullable: true })
  whatYoullLearn?: string[];

  @ManyToOne(() => ClassType)
  @JoinColumn()
  classType: ClassType;

  @ManyToOne(() => Document)
  @JoinColumn()
  largePicture: Document;

  @ManyToOne(() => Document)
  @JoinColumn()
  smallPicture: Document;

  @ManyToOne(() => Document)
  @JoinColumn()
  iconPicture: Document;

  @Column({ type: 'timestamptz', nullable: true })
  closedAt: Date;

  @Column({ type: 'timestamptz' })
  startAt: Date;

  @Column({ type: 'integer', default: 0 })
  duration: number;

  @ManyToOne(() => RubricName, { nullable: true })
  @JoinColumn()
  rubricName?: RubricName;

  @Column({ type: 'timestamptz', nullable: true })
  endAt: Date;

  @Column({ default: false })
  closed: boolean;

  @Column({ default: true })
  active: boolean;

  @Column({ default: false })
  archived: boolean;

  bookmarkId?: number | null;

  @AfterLoad()
  getBookmarkId() {
    this.bookmarkId = this?.bookmarkId || null;
  }

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn()
  coach: User;

  @ManyToOne(() => Course, { nullable: true })
  @JoinColumn({ name: 'relatedBootcampCourseId' })
  relatedBootcampCourse?: Course;

  @Column({ default: 0 })
  order: number;

  @Column({
    default: false,
  })
  isTemplate: boolean;

  @Column({ default: true })
  purchasable: boolean;

  @Column({ type: 'boolean', default: false, nullable: false })
  isSubscriptionProgram: boolean;

  @Column({ type: 'text', nullable: true })
  bylineText?: string;

  @OneToMany(() => ClassTopic, (classTopic) => classTopic.class)
  classTopics: ClassTopic[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @BeforeInsert()
  @BeforeUpdate()
  calculateDuration() {
    if (this.startAt && this.endAt) {
      const diffTime = Math.abs(this.endAt.getTime() - this.startAt.getTime());
      this.duration = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
  }
}
