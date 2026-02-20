import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class RubricTypes1728334791082 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO "${DB_TABLES.RUBRIC_NAME}" (id, "rubricName", "order", "languageId")
      VALUES (1, 'Default', 1, 1)
      ON CONFLICT (id) DO UPDATE
      SET "rubricName" = 'Default', "order" = 1, "languageId" = 1
    `);

    await queryRunner.query(`
    INSERT INTO "${DB_TABLES.RUBRIC_TYPE}"(
	id, code, "totalGrade", "rubricType", "order", "organizationId", "languageId", "rubricNameId")
	VALUES 
    (1, 'rfc', false, 'Reading for Comprehension', 1, 1, 1, 1),
    (2, 'str', false, 'Structure', 2, 1, 1, 1),
    (3, 'wf', false, 'Written Fluency', 3, 1, 1, 1),
    (4, 'sg', false, 'Spelling & Grammar', 4, 1, 1, 1),
    (5, 'tg', true, 'Total Grade', 5, 1, 1, 1)
    ON CONFLICT (id) DO UPDATE
    SET 
    code = EXCLUDED.code,
    "totalGrade" = EXCLUDED."totalGrade",
    "rubricType" = EXCLUDED."rubricType",
    "order" = EXCLUDED."order",
    "organizationId" = EXCLUDED."organizationId",
    "languageId" = EXCLUDED."languageId",
    "rubricNameId" = EXCLUDED."rubricNameId";
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
