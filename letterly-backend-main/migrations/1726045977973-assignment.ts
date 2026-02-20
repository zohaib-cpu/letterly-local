import { MigrationInterface, QueryRunner } from 'typeorm';

export class Assignment1726045977973 implements MigrationInterface {
  name = 'Assignment1726045977973';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_5dacaf53959ff43e037aef25936"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_389967e4cd56e9e9bf4f8b9670"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP CONSTRAINT "FK_10bb124b1f04cc39ea853996030"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP CONSTRAINT "FK_bc6e8cc16b10ff4c182073629fc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP CONSTRAINT "REL_10bb124b1f04cc39ea85399603"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP CONSTRAINT "REL_bc6e8cc16b10ff4c182073629f"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_rubric_type_idx_UNIQUE" ON "rubric_type" ("languageId", "rubricType") `,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD CONSTRAINT "FK_10bb124b1f04cc39ea853996030" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD CONSTRAINT "FK_bc6e8cc16b10ff4c182073629fc" FOREIGN KEY ("rubricNameId") REFERENCES "rubric_name"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_5dacaf53959ff43e037aef25936" FOREIGN KEY ("rubricNameId") REFERENCES "rubric_name"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_5dacaf53959ff43e037aef25936"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP CONSTRAINT "FK_bc6e8cc16b10ff4c182073629fc"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" DROP CONSTRAINT "FK_10bb124b1f04cc39ea853996030"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."lang_rubric_type_idx_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD CONSTRAINT "REL_bc6e8cc16b10ff4c182073629f" UNIQUE ("rubricNameId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD CONSTRAINT "REL_10bb124b1f04cc39ea85399603" UNIQUE ("organizationId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD CONSTRAINT "FK_bc6e8cc16b10ff4c182073629fc" FOREIGN KEY ("rubricNameId") REFERENCES "rubric_name"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "rubric_type" ADD CONSTRAINT "FK_10bb124b1f04cc39ea853996030" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_389967e4cd56e9e9bf4f8b9670" ON "rubric_type" ("rubricType", "languageId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_5dacaf53959ff43e037aef25936" FOREIGN KEY ("rubricNameId") REFERENCES "reading_difficulty_level"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
