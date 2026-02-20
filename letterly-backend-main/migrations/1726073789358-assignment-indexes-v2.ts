import { MigrationInterface, QueryRunner } from 'typeorm';

export class AssignmentIndexesV21726073789358 implements MigrationInterface {
  name = 'AssignmentIndexesV21726073789358';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_ca1d28e7094e132f26de092865"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_7017035799fd04f77e0321e60e"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_968678362d3f62e5eedc0da8d6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" DROP COLUMN "round"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" ADD "round" integer NOT NULL DEFAULT '1'`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" DROP CONSTRAINT "UQ_c30f9408e4dd985f38ae7c5638d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" ALTER COLUMN "order" DROP DEFAULT`,
    );
    await queryRunner.query(
      `DROP SEQUENCE "assignment_overall_status_type_order_seq"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "assignment_overall_status_type_language_order_index" ON "assignment_overall_status_type" ("languageId", "order") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "assignment_overall_status_type_language_display_text_index" ON "assignment_overall_status_type" ("languageId", "displayText") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."assignment_overall_status_type_language_display_text_index"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."assignment_overall_status_type_language_order_index"`,
    );
    await queryRunner.query(
      `CREATE SEQUENCE IF NOT EXISTS "assignment_overall_status_type_order_seq" OWNED BY "assignment_overall_status_type"."order"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" ALTER COLUMN "order" SET DEFAULT nextval('"assignment_overall_status_type_order_seq"')`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_overall_status_type" ADD CONSTRAINT "UQ_c30f9408e4dd985f38ae7c5638d" UNIQUE ("color")`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" DROP COLUMN "round"`,
    );
    await queryRunner.query(
      `ALTER TABLE "submission_type" ADD "round" character varying NOT NULL DEFAULT '1'`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_968678362d3f62e5eedc0da8d6" ON "assignment_overall_status_type" ("color", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_7017035799fd04f77e0321e60e" ON "assignment_overall_status_type" ("displayText", "languageId") `,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_ca1d28e7094e132f26de092865" ON "assignment_overall_status_type" ("order", "languageId") `,
    );
  }
}
