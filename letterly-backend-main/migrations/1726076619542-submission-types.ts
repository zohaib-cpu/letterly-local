import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class SubmissionTypes1726076619542 implements MigrationInterface {
  name = 'SubmissionTypes1726076619542';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
    INSERT INTO PUBLIC.${DB_TABLES.SUBMISSION_TYPE} ("id", "code", "submissionTypeName", "submissionTypeUsageTypeId", "languageId", "round") VALUES 
    (1, 'DRAFT_1', 'DRAFT 1', 1, 1, 1),
    (2, 'FEEDBACK_1', 'FEEDBACK 1', 2, 1, 1),
    (3, 'DRAFT_2', 'DRAFT 2', 1, 1, 2),
    (4, 'FEEDBACK_2', 'FEEDBACK 2', 2, 1, 2),
    (5, 'DRAFT_3', 'DRAFT 3', 1, 1, 3),
    (6, 'FEEDBACK_3', 'FEEDBACK 3', 2, 1, 3),
    (7, 'DRAFT_4', 'DRAFT 4', 1, 1, 4),
    (8, 'FEEDBACK_4', 'FEEDBACK 4', 2, 1, 4),
    (9, 'DRAFT_5', 'DRAFT 5', 1, 1, 5),
    (10, 'FEEDBACK_5', 'FEEDBACK 5', 2, 1, 5);`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM PUBLIC.${DB_TABLES.SUBMISSION_TYPE} WHERE "languageId" = 1;`,
    );
  }
}
