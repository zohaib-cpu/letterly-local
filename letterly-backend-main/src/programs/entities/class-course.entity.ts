import {
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';

import { DB_TABLES } from '../../config/db-tables';

import { Classes } from '../../classes/entities/classes.entity';
import { Course } from './course.entity';

@Entity({
  name: DB_TABLES.CLASS_COURSE,
})
@Index('org_course_class_UNIQUE', ['organization', 'course', 'class'], {
  unique: true,
})
export class ClassCourse {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Course)
  @JoinColumn()
  course: Course;

  @ManyToOne(() => Classes)
  @JoinColumn()
  class: Classes;
}
