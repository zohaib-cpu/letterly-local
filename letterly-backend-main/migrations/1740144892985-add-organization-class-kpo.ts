import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOrganizationClassKpo1740144892985
  implements MigrationInterface
{
  name = 'AddOrganizationClassKpo1740144892985';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."knowledge_point_owner_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" DROP COLUMN "assignmentClassificationId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" ADD "organizationId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" ADD "classId" bigint`,
    );

    await queryRunner.query(
      `CREATE UNIQUE INDEX "knowledge_point_owner_UNIQUE" ON "knowledge_point_owner" ("knowledgePointId", "assignmentId", "classTopicId", "organizationId", "classId") `,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_8889b0bfea484b1082f61ea5646" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_585d8ec12160d97181060f38b32" FOREIGN KEY ("classId") REFERENCES "class"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_585d8ec12160d97181060f38b32"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_8889b0bfea484b1082f61ea5646"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."knowledge_point_owner_UNIQUE"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" DROP COLUMN "classId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" DROP COLUMN "organizationId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_owner" ADD "assignmentClassificationId" bigint`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "knowledge_point_owner_UNIQUE" ON "knowledge_point_owner" ("knowledgePointId", "assignmentId", "classTopicId", "assignmentClassificationId") `,
    );
  }
}
