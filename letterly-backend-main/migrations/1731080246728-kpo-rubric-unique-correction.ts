import { MigrationInterface, QueryRunner } from "typeorm";

export class KpoRubricUniqueCorrection1731080246728 implements MigrationInterface {
    name = 'KpoRubricUniqueCorrection1731080246728'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."lang_rubric_type_idx_UNIQUE"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_5bfa128098cb8a4378df85bed7"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "lang_rubric_type_rubric_name_UNIQUE" ON "rubric_type" ("languageId", "rubricType", "rubricNameId") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "knowledge_point_owner_UNIQUE" ON "knowledge_point_owner" ("knowledgePointId", "assignmentId", "classTopicId", "assignmentClassificationId") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."knowledge_point_owner_UNIQUE"`);
        await queryRunner.query(`DROP INDEX "public"."lang_rubric_type_rubric_name_UNIQUE"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_5bfa128098cb8a4378df85bed7" ON "knowledge_point_owner" ("knowledgePointId") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "lang_rubric_type_idx_UNIQUE" ON "rubric_type" ("rubricType", "languageId") `);
    }

}
