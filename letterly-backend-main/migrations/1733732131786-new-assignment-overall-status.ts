import { MigrationInterface, QueryRunner } from 'typeorm';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../src/assignments/constants/assignment-overall-status-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class NewAssignmentOverallStatus1733732131786
  implements MigrationInterface
{
  name = 'NewAssignmentOverallStatus1733732131786';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        INSERT INTO ${DB_TABLES.ASSIGNMENT_OVERALL_STATUS_TYPE} 
        ("id", "languageId", "assignmentOverallStatus", "textColor", "boxColor", "displayText", "order")
        VALUES
        (20, 1, 'PROCESSING', '#4A90E2', '#E6F2FF', 'Processing', 21);
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
