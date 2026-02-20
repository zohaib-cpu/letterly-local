import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddNewRegistrationTypes1743418654550
  implements MigrationInterface
{
  name = 'AddNewRegistrationTypes1743418654550';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO "public"."registration_type" ("id", "code", "organizationId", "registrationType") VALUES 
      (6, 'BULK_STUDENT_UPLOAD', 1, 'BULK_STUDENT_UPLOAD'),
      (7, 'BULK_TEACHER_UPLOAD', 1, 'BULK_TEACHER_UPLOAD'), 
      (8, 'BULK_COACH_UPLOAD', 1, 'BULK_COACH_UPLOAD'),
      (9, 'TEACHER_ONBOARDING', 1, 'TEACHER_ONBOARDING'),
      (10, 'LOCAL_ADMIN_ONBOARDING', 1, 'LOCAL_ADMIN_ONBOARDING'),
      (11, 'LOCAL_SUPERUSER_ADMIN_ONBOARDING', 1, 'LOCAL_SUPERUSER_ADMIN_ONBOARDING')
      ON CONFLICT ("id") DO UPDATE SET "code" = EXCLUDED."code", "organizationId" = EXCLUDED."organizationId", "registrationType" = EXCLUDED."registrationType"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM "public"."registration_type" WHERE "id" IN (6, 7, 8, 9, 10, 11);`,
    );
  }
}
