import { MigrationInterface, QueryRunner } from 'typeorm';

export class MatrixColumns1730535181700 implements MigrationInterface {
  name = 'MatrixColumns1730535181700';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "matrix" DROP COLUMN "week"`);
    await queryRunner.query(`ALTER TABLE "matrix" DROP COLUMN "year"`);
    await queryRunner.query(`DROP INDEX "public"."org_student_UNIQUE"`);
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_student_class_topic_knowledge_point_UNIQUE" ON "matrix" ("organizationId", "studentId", "classTopicId", "knowledgePointId") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "matrix" ADD "year" integer`);
    await queryRunner.query(
      `ALTER TABLE "matrix" ADD "week" integer GENERATED ALWAYS AS (CASE WHEN "createdAt" IS NOT NULL THEN EXTRACT(WEEK FROM "createdAt") ELSE NULL END) STORED`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."org_student_class_topic_knowledge_pointUNIQUE"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "org_student_UNIQUE" ON "matrix" ("organizationId", "studentId") `,
    );
  }
}
