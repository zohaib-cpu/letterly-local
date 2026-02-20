import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class DropSubmissionTriggers1731315228536 implements MigrationInterface {
  name = 'DropSubmissionTriggers1731315228536';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP TRIGGER IF EXISTS submission_event_trigger ON ${DB_TABLES.SUBMISSION};
            DROP TRIGGER IF EXISTS assignment_event_trigger ON ${DB_TABLES.ASSIGNMENT};
            DROP FUNCTION IF EXISTS create_submission_assignment_event();
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
