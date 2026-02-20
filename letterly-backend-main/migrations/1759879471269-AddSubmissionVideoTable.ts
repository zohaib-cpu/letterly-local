import { MigrationInterface, QueryRunner } from "typeorm";

export class AddSubmissionVideoTable1759879471269 implements MigrationInterface {
    name = 'AddSubmissionVideoTable1759879471269'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "submission_video" (
                "id" BIGSERIAL NOT NULL,
                "submissionId" BIGINT NOT NULL,
                "muxAssetId" VARCHAR NOT NULL,
                "muxPlaybackId" VARCHAR NOT NULL,
                "fileName" VARCHAR,
                "fileSize" INTEGER,
                "duration" INTEGER,
                "videoMetadata" JSONB,
                "aiProcessed" BOOLEAN NOT NULL DEFAULT false,
                "aiProcessedAt" TIMESTAMPTZ,
                "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
                "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "PK_submission_video" PRIMARY KEY ("id")
            )
        `);

        // Add foreign key constraint to submission table
        await queryRunner.query(`
            ALTER TABLE "submission_video" 
            ADD CONSTRAINT "FK_submission_video_submissionId" 
            FOREIGN KEY ("submissionId") 
            REFERENCES "submission"("id") 
            ON DELETE CASCADE
        `);

        // Add indexes for better performance
        await queryRunner.query(`
            CREATE INDEX "IDX_submission_video_submissionId" 
            ON "submission_video" ("submissionId")
        `);

        await queryRunner.query(`
            CREATE INDEX "IDX_submission_video_muxAssetId" 
            ON "submission_video" ("muxAssetId")
        `);

        await queryRunner.query(`
            CREATE INDEX "IDX_submission_video_createdAt" 
            ON "submission_video" ("createdAt")
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Drop indexes
        await queryRunner.query(`DROP INDEX "IDX_submission_video_createdAt"`);
        await queryRunner.query(`DROP INDEX "IDX_submission_video_muxAssetId"`);
        await queryRunner.query(`DROP INDEX "IDX_submission_video_submissionId"`);
        
        // Drop foreign key constraint
        await queryRunner.query(`ALTER TABLE "submission_video" DROP CONSTRAINT "FK_submission_video_submissionId"`);
        
        // Drop table
        await queryRunner.query(`DROP TABLE "submission_video"`);
    }
}

