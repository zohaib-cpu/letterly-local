import { MigrationInterface, QueryRunner } from "typeorm";

export class KnowledgePointsRelationUpdates1727185310180 implements MigrationInterface {
    name = 'KnowledgePointsRelationUpdates1727185310180'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."lang_knowledge_point_classification_name_UNIQUE"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_classification" DROP CONSTRAINT "UQ_b220ee641e4167ee0e215788a74"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point" DROP CONSTRAINT "FK_e9626da1c9c54dfd20e8a261700"`);
        await queryRunner.query(`DROP INDEX "public"."lang_knowledge_point_classification_knowledge_point_name_UNIQUE"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point" DROP CONSTRAINT "REL_e9626da1c9c54dfd20e8a26170"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_639a2280a06e3cc4f10fdc83399"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_7ed7f197bf17f0f9fbc42472db3"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_383987673bf1639872ac9fb4608"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "REL_639a2280a06e3cc4f10fdc8339"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "REL_7ed7f197bf17f0f9fbc42472db"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "REL_383987673bf1639872ac9fb460"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "lang_knowledge_point_classification_name_UNIQUE" ON "knowledge_point_classification" ("languageId", "knowledgePointClassificationName") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "lang_knowledge_point_classification_knowledge_point_name_UNIQUE" ON "knowledge_point" ("languageId", "knowledgePointClassificationId", "knowledgePointName") `);
        await queryRunner.query(`ALTER TABLE "knowledge_point" ADD CONSTRAINT "FK_e9626da1c9c54dfd20e8a261700" FOREIGN KEY ("knowledgePointClassificationId") REFERENCES "knowledge_point_classification"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_639a2280a06e3cc4f10fdc83399" FOREIGN KEY ("assignmentId") REFERENCES "assignment"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_7ed7f197bf17f0f9fbc42472db3" FOREIGN KEY ("classTopicId") REFERENCES "class_topic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_383987673bf1639872ac9fb4608" FOREIGN KEY ("assignmentClassificationId") REFERENCES "assignment_classification"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_383987673bf1639872ac9fb4608"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_7ed7f197bf17f0f9fbc42472db3"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" DROP CONSTRAINT "FK_639a2280a06e3cc4f10fdc83399"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point" DROP CONSTRAINT "FK_e9626da1c9c54dfd20e8a261700"`);
        await queryRunner.query(`DROP INDEX "public"."lang_knowledge_point_classification_knowledge_point_name_UNIQUE"`);
        await queryRunner.query(`DROP INDEX "public"."lang_knowledge_point_classification_name_UNIQUE"`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "REL_383987673bf1639872ac9fb460" UNIQUE ("assignmentClassificationId")`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "REL_7ed7f197bf17f0f9fbc42472db" UNIQUE ("classTopicId")`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "REL_639a2280a06e3cc4f10fdc8339" UNIQUE ("assignmentId")`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_383987673bf1639872ac9fb4608" FOREIGN KEY ("assignmentClassificationId") REFERENCES "assignment_classification"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_7ed7f197bf17f0f9fbc42472db3" FOREIGN KEY ("classTopicId") REFERENCES "class_topic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_owner" ADD CONSTRAINT "FK_639a2280a06e3cc4f10fdc83399" FOREIGN KEY ("assignmentId") REFERENCES "assignment"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "knowledge_point" ADD CONSTRAINT "REL_e9626da1c9c54dfd20e8a26170" UNIQUE ("knowledgePointClassificationId")`);
        await queryRunner.query(`CREATE UNIQUE INDEX "lang_knowledge_point_classification_knowledge_point_name_UNIQUE" ON "knowledge_point" ("knowledgePointName", "languageId", "knowledgePointClassificationId") `);
        await queryRunner.query(`ALTER TABLE "knowledge_point" ADD CONSTRAINT "FK_e9626da1c9c54dfd20e8a261700" FOREIGN KEY ("knowledgePointClassificationId") REFERENCES "knowledge_point_classification"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "knowledge_point_classification" ADD CONSTRAINT "UQ_b220ee641e4167ee0e215788a74" UNIQUE ("knowledgePointClassificationName")`);
        await queryRunner.query(`CREATE UNIQUE INDEX "lang_knowledge_point_classification_name_UNIQUE" ON "knowledge_point_classification" ("knowledgePointClassificationName", "languageId") `);
    }

}
