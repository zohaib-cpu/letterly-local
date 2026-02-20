import { MigrationInterface, QueryRunner } from 'typeorm';

export class RoundLimits1764150787710 implements MigrationInterface {
  name = 'RoundLimits1764150787710';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Update an existing status type order if needed
    await queryRunner.query(`
        UPDATE "public"."assignment_overall_status_type"
        SET "order" = 24
        WHERE "id" = 20
      `);

    // Insert new submission types for rounds 6-10 (DRAFT/FEEDBACK)
    await queryRunner.query(`
      INSERT INTO "public"."submission_type"
        ("id", "code", "submissionTypeName", "submissionTypeUsageTypeId", "languageId", "round")
      VALUES
        (11, 'DRAFT_6', 'DRAFT 6', 1, 1, 6),
        (12, 'FEEDBACK_6', 'FEEDBACK 6', 2, 1, 6),
        (13, 'DRAFT_7', 'DRAFT 7', 1, 1, 7),
        (14, 'FEEDBACK_7', 'FEEDBACK 7', 2, 1, 7),
        (15, 'DRAFT_8', 'DRAFT 8', 1, 1, 8),
        (16, 'FEEDBACK_8', 'FEEDBACK 8', 2, 1, 8),
        (17, 'DRAFT_9', 'DRAFT 9', 1, 1, 9),
        (18, 'FEEDBACK_9', 'FEEDBACK 9', 2, 1, 9),
        (19, 'DRAFT_10', 'DRAFT 10', 1, 1, 10),
        (20, 'FEEDBACK_10', 'FEEDBACK 10', 2, 1, 10)
      ON CONFLICT ("id") DO NOTHING;
    `);

    // Insert new assignment overall status types for rounds 8-10
    await queryRunner.query(`
      INSERT INTO "public"."assignment_overall_status_type"
        ("id", "assignmentOverallStatus", "displayText", "order", "createdAt", "updatedAt", "deletedAt", "languageId", "textColor", "boxColor")
      VALUES
        (21, 'DRAFT 8', 'Draft 8', 17, '2024-11-13 08:30:24.4361', '2024-11-13 08:30:24.4361', NULL, 1, '#8D6E63', '#EFEBE9'),
        (22, 'FEEDBACK 8', 'Feedback 8', 18, '2024-11-13 08:30:24.4361', '2024-11-13 08:30:24.4361', NULL, 1, '#42A5F5', '#E3F2FD'),
        (23, 'DRAFT 9', 'Draft 9', 19, '2024-11-13 08:30:24.4361', '2024-11-13 08:30:24.4361', NULL, 1, '#8D6E63', '#EFEBE9'),
        (24, 'FEEDBACK 9', 'Feedback 9', 20, '2024-11-13 08:30:24.4361', '2024-11-13 08:30:24.4361', NULL, 1, '#42A5F5', '#E3F2FD'),
        (25, 'DRAFT 10', 'Draft 10', 21, '2024-11-13 08:30:24.4361', '2024-11-13 08:30:24.4361', NULL, 1, '#8D6E63', '#EFEBE9'),
        (26, 'FEEDBACK 10', 'Feedback 10', 22, '2024-11-13 08:30:24.4361', '2024-11-13 08:30:24.4361', NULL, 1, '#42A5F5', '#E3F2FD')
      ON CONFLICT ("id") DO NOTHING;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Delete newly inserted assignment_overall_status_type rows
    await queryRunner.query(`
      DELETE FROM "public"."assignment_overall_status_type"
      WHERE "id" IN (21, 22, 23, 24, 25, 26)
    `);

    // Delete new submission_type rows
    await queryRunner.query(`
      DELETE FROM "public"."submission_type"
      WHERE "id" IN (11, 12, 13, 14, 15, 16, 17, 18, 19, 20)
    `);

    // Revert order change for row with id = 20, if desired (assume was 16 before, adjust as needed)
    await queryRunner.query(`
      UPDATE "public"."assignment_overall_status_type"
      SET "order" = 16
      WHERE "id" = 20
    `);
  }
}
