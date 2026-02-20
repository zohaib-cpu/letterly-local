import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { EventActionType } from './event-action-type.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.EVENT_RECORD_TYPE,
})
@Index(
  'table_type_event_action_type_UNIQUE',
  ['tableType', 'eventActionType'],
  {
    unique: true,
  },
)
export class EventRecordType {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column()
  tableType: string;

  @ManyToOne(() => EventActionType)
  @JoinColumn()
  eventActionType: EventActionType;
}
