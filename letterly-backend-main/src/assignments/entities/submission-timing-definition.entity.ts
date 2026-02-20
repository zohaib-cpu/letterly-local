import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.SUBMISSION_TIMING_DEFINITION,
})
export class SubmissionTimingDefinition {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ unique: true })
  timingDefinition: string;
}
