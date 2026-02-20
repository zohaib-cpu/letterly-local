import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddVideoAssignmentType1759793321023 implements MigrationInterface {
  name = 'AddVideoAssignmentType1759793321023';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO assignment_type (id, code, "assignmentType", "requireSubmission", "order", "languageId") VALUES (4, 'VIDEO', 'VIDEO', true, 4, 1)
       ON CONFLICT (id) DO UPDATE SET code = EXCLUDED.code, "assignmentType" = EXCLUDED."assignmentType", "requireSubmission" = EXCLUDED."requireSubmission", "order" = EXCLUDED."order", "languageId" = EXCLUDED."languageId"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove Video assignment type from assignment_type table
    await queryRunner.query(
      `DELETE FROM assignment_type WHERE code = 'VIDEO' AND "assignmentType" = 'VIDEO'`,
    );
  }
}
