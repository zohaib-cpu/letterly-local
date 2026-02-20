import { MigrationInterface, QueryRunner } from "typeorm";

export class FeedbackKnowledgePointsRubricUpdates1730276719600 implements MigrationInterface {
    name = 'FeedbackKnowledgePointsRubricUpdates1730276719600'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."submission_knowledge_point_ai_generated_UNIQUE"`);
        await queryRunner.query(`CREATE TABLE "feedback_knowledge_point_source" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "feedbackKnowledgePointSource" character varying(255) NOT NULL, "languageId" bigint, CONSTRAINT "PK_1cade093d1d1cf1b3e432b0bafa" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "feedback_knowledge_point_source_code_UNIQUE" ON "feedback_knowledge_point_source" ("code") `);
        await queryRunner.query(`CREATE UNIQUE INDEX "lang_feedback_knowledge_point_source_UNIQUE" ON "feedback_knowledge_point_source" ("languageId", "feedbackKnowledgePointSource") `);
        await queryRunner.query(`ALTER TABLE "rubric_type" ADD "maxGrade" integer NOT NULL DEFAULT 25`);
        await queryRunner.query(`ALTER TABLE "feedback_knowledge_point" ADD "feedbackKnowledgePointSourceId" bigint`);
        await queryRunner.query(`CREATE UNIQUE INDEX "submission_knowledge_point_source_sequence_paragraph_UNIQUE" ON "feedback_knowledge_point" ("submissionId", "knowledgePointId", "feedbackKnowledgePointSourceId", "sequenceOfText", "paragraphNumber") `);
        await queryRunner.query(`ALTER TABLE "rubric_type" ADD CONSTRAINT "CHK_24a1c86c235436eb739498261a" CHECK ("maxGrade" >= 0 AND "maxGrade" <= 100)`);
        await queryRunner.query(`ALTER TABLE "feedback_knowledge_point_source" ADD CONSTRAINT "FK_a619d9081e9ef18e8e45b6be283" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "feedback_knowledge_point" ADD CONSTRAINT "FK_c423f0f4a778f9f5867a8dcd3c4" FOREIGN KEY ("feedbackKnowledgePointSourceId") REFERENCES "feedback_knowledge_point_source"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);

        await queryRunner.query(`INSERT INTO "feedback_knowledge_point_source" ("id", "code", "feedbackKnowledgePointSource", "languageId") VALUES (1, 'AI', 'AI', 1)`);
        await queryRunner.query(`INSERT INTO "feedback_knowledge_point_source" ("id", "code", "feedbackKnowledgePointSource", "languageId") VALUES (2, 'COACH', 'Coach', 1)`);
        await queryRunner.query(`INSERT INTO "feedback_knowledge_point_source" ("id", "code", "feedbackKnowledgePointSource", "languageId") VALUES (3, 'TEACHER', 'Teacher', 1)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "feedback_knowledge_point" DROP CONSTRAINT "FK_c423f0f4a778f9f5867a8dcd3c4"`);
        await queryRunner.query(`ALTER TABLE "feedback_knowledge_point_source" DROP CONSTRAINT "FK_a619d9081e9ef18e8e45b6be283"`);
        await queryRunner.query(`ALTER TABLE "rubric_type" DROP CONSTRAINT "CHK_24a1c86c235436eb739498261a"`);
        await queryRunner.query(`DROP INDEX "public"."submission_knowledge_point_source_sequence_paragraph_UNIQUE"`);
        await queryRunner.query(`ALTER TABLE "feedback_knowledge_point" DROP COLUMN "feedbackKnowledgePointSourceId"`);
        await queryRunner.query(`ALTER TABLE "rubric_type" DROP COLUMN "maxGrade"`);
        await queryRunner.query(`ALTER TABLE "rubric_type" ALTER COLUMN "maxGrade" DROP DEFAULT`);
        await queryRunner.query(`DROP INDEX "public"."lang_feedback_knowledge_point_source_UNIQUE"`);
        await queryRunner.query(`DROP INDEX "public"."feedback_knowledge_point_source_code_UNIQUE"`);
        await queryRunner.query(`DROP TABLE "feedback_knowledge_point_source"`);
        await queryRunner.query(`CREATE UNIQUE INDEX "submission_knowledge_point_ai_generated_UNIQUE" ON "feedback_knowledge_point" ("aiGenerated", "knowledgePointId", "submissionId") `);
        await queryRunner.query(`DELETE FROM "feedback_knowledge_point_source" WHERE "id" IN (1, 2, 3)`);
    }
}
