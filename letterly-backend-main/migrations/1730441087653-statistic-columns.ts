import { MigrationInterface, QueryRunner } from 'typeorm';

export class StatisticColumns1730441087653 implements MigrationInterface {
  name = 'StatisticColumns1730441087653';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."org_student_created_at_UNIQUE"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_student_class_topic_created_at_UNIQUE" ON "statistic" ("organizationId", "studentId", "classTopicId", "createdAt") `,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend" ADD "classTopicId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "matrix" ADD "year" integer GENERATED ALWAYS AS (CASE WHEN "createdAt" IS NOT NULL THEN EXTRACT(YEAR FROM "createdAt") ELSE NULL END) STORED`,
    );
    await queryRunner.query(`ALTER TABLE "matrix" ADD "classTopicId" bigint`);
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_user_trend_item_created_at_UNIQUE" ON "statistic_trend" ("organizationId", "userId", "statisticTrendItemId", "createdAt") `,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend" ADD CONSTRAINT "FK_4e923aacdb892141baa4a6a4232" FOREIGN KEY ("classTopicId") REFERENCES "class_topic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "matrix" ADD CONSTRAINT "FK_a15c064b8903168ab7744bfff09" FOREIGN KEY ("classTopicId") REFERENCES "class_topic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "matrix" DROP CONSTRAINT "FK_a15c064b8903168ab7744bfff09"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_trend" DROP CONSTRAINT "FK_4e923aacdb892141baa4a6a4232"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."org_user_trend_item_created_at_UNIQUE"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."org_student_class_topic_created_at_UNIQUE"`,
    );
    await queryRunner.query(`ALTER TABLE "matrix" DROP COLUMN "classTopicId"`);
    await queryRunner.query(`ALTER TABLE "matrix" DROP COLUMN "year"`);
    await queryRunner.query(
      `ALTER TABLE "statistic_trend" DROP COLUMN "classTopicId"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_student_created_at_UNIQUE" ON "statistic" ("createdAt", "organizationId", "studentId") `,
    );
  }
}
