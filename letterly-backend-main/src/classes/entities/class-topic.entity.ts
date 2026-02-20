import {
  AfterLoad,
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
import { Topic } from './topic.entity';
import { PublicationType } from './publication-type.entity';
import { RubricName } from '../../assignments/entities/rubric-name.entity';
import { User } from '../../user/entities/user.entity';
import { Document } from '../../documents/entities/document.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.CLASS_TOPIC,
})
export class ClassTopic {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @ManyToOne(() => Classes)
  @JoinColumn()
  class: Classes;

  @ManyToOne(() => Topic)
  @JoinColumn()
  topic: Topic;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn()
  coach: User;

  @ManyToOne(() => Document, { nullable: true })
  @JoinColumn()
  image: Document;

  @Column({ nullable: true })
  description?: string;

  @ManyToOne(() => RubricName, { nullable: true })
  @JoinColumn()
  rubricName?: RubricName;

  @Column()
  title: string;

  @ManyToOne(() => PublicationType)
  @JoinColumn()
  publicationType: PublicationType;

  @Column({ default: 0 })
  averageGrade: number;

  @Column({ type: 'timestamptz' })
  averageGradeTime: Date;

  @Column({ default: true })
  draft: boolean;

  @Column({ default: true })
  active: boolean;

  @Column({ default: false })
  closed: boolean;

  bookmarkId?: number | null;

  @AfterLoad()
  getBookmarkId() {
    this.bookmarkId = this?.bookmarkId || null;
  }

  @Column({ default: false })
  archive: boolean;

  @Column({ default: 0 })
  order: number;

  @Column({ type: 'timestamptz', nullable: true })
  archivedAt: Date;

  @Column({ type: 'boolean', default: false, nullable: false })
  isSubscriptionProgram: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
