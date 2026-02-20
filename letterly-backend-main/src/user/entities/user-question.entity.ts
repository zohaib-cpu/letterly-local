import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Generated,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';
import { UserType } from './user-type.entity';
import { DB_TABLES } from '../../config/db-tables';

import { Language } from '../../languages/entities/language.entity';
import { USER_QUESTION_FIELD_TYPE } from '../constants/user-question-field-type.constant';

@Entity({
  name: DB_TABLES.USER_QUESTION,
})
export class UserQuestion {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @ManyToOne(() => UserType)
  @JoinColumn()
  userType: UserType;

  @Column()
  question: string;

  @Column({
    type: 'enum',
    enum: USER_QUESTION_FIELD_TYPE,
    default: USER_QUESTION_FIELD_TYPE.TEXT,
  })
  fieldType: USER_QUESTION_FIELD_TYPE;

  @Column('simple-array', { nullable: true })
  possibleAnswers: string[];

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
