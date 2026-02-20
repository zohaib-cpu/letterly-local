import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.ASSIGNMENT_CLASSIFICATION,
})
export class AssignmentClassification {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  assignmentType: string;
}
