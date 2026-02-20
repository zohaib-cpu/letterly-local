import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AssignmentProgress1726149627286 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO ${DB_TABLES.ASSIGNMENT_PROGRESS} (code, progress, "order", "deletedAt", "languageId")
            VALUES
            ('NOT_STARTED', 'Not Started', 1, NULL, 1),
            ('IN_PROGRESS', 'In Progress', 2, NULL, 1),
            ('ALMOST_DUE', 'Almost Due', 3, NULL, 1),
            ('OVERDUE', 'Overdue', 4, NULL, 1),
            ('COMPLETE', 'Complete', 5, NULL, 1);
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DELETE FROM ${DB_TABLES.ASSIGNMENT_PROGRESS} WHERE code IN ('NOT_STARTED', 'IN_PROGRESS', 'ALMOST_DUE', 'OVERDUE', 'COMPLETE');
    `);
  }
}
