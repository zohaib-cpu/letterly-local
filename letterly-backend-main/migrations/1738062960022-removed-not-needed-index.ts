import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemovedNotNeededIndex1738062960022 implements MigrationInterface {
  name = 'RemovedNotNeededIndex1738062960022';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS "public"."lang_assignment_name_created_year_created_week_UNIQUE"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_assignment_name_created_year_created_week_UNIQUE" ON "assignment" ("assignmentName", "languageId", "createdYear", "createdWeek") `,
    );
  }
}
