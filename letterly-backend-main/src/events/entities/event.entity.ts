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
import { EventRecordType } from './event-record-type.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.EVENT,
})
export class Event {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => EventRecordType)
  @JoinColumn()
  eventRecordType: EventRecordType;

  @Column({ default: false })
  processed: boolean;

  @Column({ type: 'int', default: 0 })
  processingAttempts: number;

  @Column({ type: 'bigint', nullable: true })
  relatedRecordId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
