import { MigrationInterface, QueryRunner } from 'typeorm';

export class RubicNameOrganization1741616827930 implements MigrationInterface {
  name = 'RubicNameOrganization1741616827930';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."lang_rubric_name_UNIQUE"`);
    await queryRunner.query(
      `ALTER TABLE "rubric_name" ADD "organizationId" bigint`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_rubric_name_UNIQUE" ON "rubric_name" ("languageId", "rubricName", "organizationId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_name" ADD CONSTRAINT "FK_9367e3bca03773b2a96f40cae17" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "rubric_name" DROP CONSTRAINT "FK_9367e3bca03773b2a96f40cae17"`,
    );
    await queryRunner.query(`DROP INDEX "public"."lang_rubric_name_UNIQUE"`);
    await queryRunner.query(
      `ALTER TABLE "rubric_name" DROP COLUMN "organizationId"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_rubric_name_UNIQUE" ON "rubric_name" ("rubricName", "languageId") `,
    );
  }
}
