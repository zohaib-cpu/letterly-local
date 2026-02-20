import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class ProgramCourseUniqueSoftDelete1748586113312
  implements MigrationInterface
{
  name = 'ProgramCourseUniqueSoftDelete1748586113312';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // First drop the existing constraint
    await queryRunner.query(
      `DROP INDEX "public"."org_lang_program_name_UNIQUE"`,
    );

    // Recreate it with the WHERE clause for soft delete
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_program_name_UNIQUE" ON "${DB_TABLES.PROGRAM}" ("organizationId", "languageId", "programName") WHERE "deletedAt" IS NULL`,
    );

    await queryRunner.query(
      `DROP INDEX "public"."org_lang_course_name_UNIQUE"`,
    );

    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_course_name_UNIQUE" ON "${DB_TABLES.COURSE}" ("organizationId", "languageId", "courseName") WHERE "deletedAt" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Restore the original index without the WHERE clause
    await queryRunner.query(
      `DROP INDEX "public"."org_lang_program_name_UNIQUE"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_program_name_UNIQUE" ON "${DB_TABLES.PROGRAM}" ("organizationId", "languageId", "programName")`,
    );

    await queryRunner.query(
      `DROP INDEX "public"."org_lang_course_name_UNIQUE"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_lang_course_name_UNIQUE" ON "${DB_TABLES.COURSE}" ("organizationId", "languageId", "courseName")`,
    );
  }
}
