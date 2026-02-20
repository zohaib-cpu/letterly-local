import { MigrationInterface, QueryRunner } from 'typeorm';

export class SubmissionTypes1726076619541 implements MigrationInterface {
  name = 'SubmissionTypes1726076619541';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_98b15e75a9378ba05f084e4086"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" DROP CONSTRAINT "FK_ed30db234cc02235a10dc23ba54"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" DROP CONSTRAINT "REL_ed30db234cc02235a10dc23ba5"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_sub_type_name_IDX_UNIQUE" ON "submission_type" ("languageId", "submissionTypeUsageTypeId", "submissionTypeName") `,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" ADD CONSTRAINT "FK_ed30db234cc02235a10dc23ba54" FOREIGN KEY ("submissionTypeUsageTypeId") REFERENCES "submission_type_usage_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "submission_type" DROP CONSTRAINT "FK_ed30db234cc02235a10dc23ba54"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."lang_sub_type_name_IDX_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" ADD CONSTRAINT "REL_ed30db234cc02235a10dc23ba5" UNIQUE ("submissionTypeUsageTypeId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" ADD CONSTRAINT "FK_ed30db234cc02235a10dc23ba54" FOREIGN KEY ("submissionTypeUsageTypeId") REFERENCES "submission_type_usage_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_98b15e75a9378ba05f084e4086" ON "submission_type" ("submissionTypeName", "submissionTypeUsageTypeId", "languageId") `,
    );
  }
}
