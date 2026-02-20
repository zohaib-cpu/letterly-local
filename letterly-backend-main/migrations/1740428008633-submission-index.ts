import { MigrationInterface, QueryRunner } from 'typeorm';

export class SubmissionIndex1740428008633 implements MigrationInterface {
  name = 'SubmissionIndex1740428008633';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."org_assignment_student_submission_type_UNIQUE"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_assignment_student_submission_type_UNIQUE" ON "submission" ("organizationId", "assignmentId", "studentId", "submissionTypeId") WHERE "deletedAt" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."org_assignment_student_submission_type_UNIQUE"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_assignment_student_submission_type_UNIQUE" ON "submission" ("organizationId", "assignmentId", "studentId", "submissionTypeId") `,
    );
  }
}
