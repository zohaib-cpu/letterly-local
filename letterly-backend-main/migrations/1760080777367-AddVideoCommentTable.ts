import { MigrationInterface, QueryRunner } from "typeorm";

export class AddVideoCommentTable1760080777367 implements MigrationInterface {
    name = 'AddVideoCommentTable1760080777367'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "video_comment" (
            "id" BIGSERIAL NOT NULL,
            "submissionVideoId" BIGINT NOT NULL,
            "authorId" BIGINT NOT NULL,
            "knowledgePointId" BIGINT NULL,
            "timestamp" INTEGER NULL,
            "comment" VARCHAR NOT NULL,
            "muxReplyAssetId" VARCHAR NULL,
            "muxReplyPlaybackId" VARCHAR NULL,
            "isAIGenerated" BOOLEAN NOT NULL DEFAULT false,
            "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
            "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
            CONSTRAINT "PK_video_comment" PRIMARY KEY ("id")
        )`);
        
        await queryRunner.query(`CREATE INDEX "IDX_video_comment_submissionVideoId" ON "video_comment" ("submissionVideoId")`);
        await queryRunner.query(`CREATE INDEX "IDX_video_comment_authorId" ON "video_comment" ("authorId")`);
        await queryRunner.query(`CREATE INDEX "IDX_video_comment_timestamp" ON "video_comment" ("timestamp")`);
        
        await queryRunner.query(`ALTER TABLE "video_comment" ADD CONSTRAINT "FK_video_comment_submissionVideoId" FOREIGN KEY ("submissionVideoId") REFERENCES "submission_video"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "video_comment" ADD CONSTRAINT "FK_video_comment_authorId" FOREIGN KEY ("authorId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "video_comment" ADD CONSTRAINT "FK_video_comment_knowledgePointId" FOREIGN KEY ("knowledgePointId") REFERENCES "knowledge_point"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "video_comment" DROP CONSTRAINT "FK_video_comment_knowledgePointId"`);
        await queryRunner.query(`ALTER TABLE "video_comment" DROP CONSTRAINT "FK_video_comment_authorId"`);
        await queryRunner.query(`ALTER TABLE "video_comment" DROP CONSTRAINT "FK_video_comment_submissionVideoId"`);
        await queryRunner.query(`DROP INDEX "IDX_video_comment_timestamp"`);
        await queryRunner.query(`DROP INDEX "IDX_video_comment_authorId"`);
        await queryRunner.query(`DROP INDEX "IDX_video_comment_submissionVideoId"`);
        await queryRunner.query(`DROP TABLE "video_comment"`);
    }
}