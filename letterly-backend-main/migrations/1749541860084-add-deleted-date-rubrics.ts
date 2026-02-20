import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddDeletedDateRubrics1749541860084 implements MigrationInterface {
  name = 'AddDeletedDateRubrics1749541860084';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "rubric_name" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_name" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_name" ADD "deletedAt" TIMESTAMP`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD "deletedAt" TIMESTAMP`,
    );

    await queryRunner.query(
      `DROP INDEX "public"."lang_rubric_type_rubric_name_organization_UNIQUE"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_rubric_type_rubric_name_organization_UNIQUE" ON "${DB_TABLES.RUBRIC_TYPE}" ("organizationId", "languageId", "rubricNameId", "rubricType") WHERE "deletedAt" IS NULL`,
    );

    await queryRunner.query(`DROP INDEX "public"."lang_rubric_name_UNIQUE"`);
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_rubric_name_UNIQUE" ON "${DB_TABLES.RUBRIC_NAME}" ("organizationId", "languageId", "rubricName") WHERE "deletedAt" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP COLUMN "deletedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP COLUMN "updatedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP COLUMN "createdAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_name" DROP COLUMN "deletedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_name" DROP COLUMN "updatedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_name" DROP COLUMN "createdAt"`,
    );
  }
}
