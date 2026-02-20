import { MigrationInterface, QueryRunner } from "typeorm";

export class KpoRelationScope1731080595087 implements MigrationInterface {
    name = 'KpoRelationScope1731080595087'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_5bfa128098cb8a4378df85bed73"`);
        await queryRunner.query(`DROP INDEX "public"."knowledge_point_owner_UNIQUE"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "REL_5bfa128098cb8a4378df85bed7"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "knowledge_point_owner_UNIQUE" ON "knowledge_point_owner" ("knowledgePointId", "assignmentId", "classTopicId", "assignmentClassificationId") `);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_5bfa128098cb8a4378df85bed73" FOREIGN KEY ("knowledgePointId") REFERENCES "knowledge_point"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_5bfa128098cb8a4378df85bed73"`);
        await queryRunner.query(`DROP INDEX "public"."knowledge_point_owner_UNIQUE"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "REL_5bfa128098cb8a4378df85bed7" UNIQUE ("knowledgePointId")`);
        await queryRunner.query(`CREATE UNIQUE INDEX "knowledge_point_owner_UNIQUE" ON "knowledge_point_owner" ("knowledgePointId", "assignmentId", "classTopicId", "assignmentClassificationId") `);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_5bfa128098cb8a4378df85bed73" FOREIGN KEY ("knowledgePointId") REFERENCES "knowledge_point"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
