import { MigrationInterface, QueryRunner } from 'typeorm';

export class AssignmentsChanges1732112988889 implements MigrationInterface {
  name = 'AssignmentsChanges1732112988889';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "assignment_essay_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "assignmentEssayType" character varying NOT NULL, "requireSubmission" boolean NOT NULL, "order" SERIAL NOT NULL, "languageId" bigint, CONSTRAINT "PK_868128903970784dd6042315805" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_assignment_essay_type_UNIQUE" ON "assignment_essay_type" ("languageId", "assignmentEssayType") `,
    );
    await queryRunner.query(
      `CREATE TABLE "assignment_journal_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "assignmentJournalType" character varying NOT NULL, "languageId" bigint, CONSTRAINT "PK_1c69026e57580c40f2fabdf1d81" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_assignment_journal_type_UNIQUE" ON "assignment_journal_type" ("languageId", "assignmentJournalType") `,
    );
    await queryRunner.query(
      `CREATE TABLE "assignment_writing_prompt_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "assignmentWritingPromptType" character varying NOT NULL, "languageId" bigint, CONSTRAINT "PK_ce53c52e6a74f10fd0eb669b80f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "lang_assignment_writing_prompt_type_UNIQUE" ON "assignment_writing_prompt_type" ("languageId", "assignmentWritingPromptType") `,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD "order" integer NOT NULL DEFAULT '0'`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD "assignmentEssayTypeId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD "assignmentJournalTypeId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD "assignmentWritingPromptTypeId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_essay_type" ADD CONSTRAINT "FK_e389a29031430a9e40561e710b3" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_journal_type" ADD CONSTRAINT "FK_3d6b4afc14e2f455f2cac3195ef" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_writing_prompt_type" ADD CONSTRAINT "FK_2e1cb65299e0ee7df559b267dee" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_a14d5f703ceb683f72710bb2e7a" FOREIGN KEY ("assignmentEssayTypeId") REFERENCES "assignment_essay_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_d6491a3155a0462f2d79a33ffd0" FOREIGN KEY ("assignmentJournalTypeId") REFERENCES "assignment_journal_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD CONSTRAINT "FK_26d3320806be9d171e5f50a7ffb" FOREIGN KEY ("assignmentWritingPromptTypeId") REFERENCES "assignment_writing_prompt_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD "draft" boolean NOT NULL DEFAULT true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "assignment" DROP COLUMN "draft"`);

    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_26d3320806be9d171e5f50a7ffb"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_d6491a3155a0462f2d79a33ffd0"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP CONSTRAINT "FK_a14d5f703ceb683f72710bb2e7a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_writing_prompt_type" DROP CONSTRAINT "FK_2e1cb65299e0ee7df559b267dee"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_journal_type" DROP CONSTRAINT "FK_3d6b4afc14e2f455f2cac3195ef"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_essay_type" DROP CONSTRAINT "FK_e389a29031430a9e40561e710b3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP COLUMN "assignmentWritingPromptTypeId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP COLUMN "assignmentJournalTypeId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP COLUMN "assignmentEssayTypeId"`,
    );
    await queryRunner.query(`ALTER TABLE "assignment" DROP COLUMN "order"`);
    await queryRunner.query(
      `DROP INDEX "public"."lang_assignment_writing_prompt_type_UNIQUE"`,
    );
    await queryRunner.query(`DROP TABLE "assignment_writing_prompt_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."lang_assignment_journal_type_UNIQUE"`,
    );
    await queryRunner.query(`DROP TABLE "assignment_journal_type"`);
    await queryRunner.query(
      `DROP INDEX "public"."lang_assignment_essay_type_UNIQUE"`,
    );
    await queryRunner.query(`DROP TABLE "assignment_essay_type"`);
  }
}
