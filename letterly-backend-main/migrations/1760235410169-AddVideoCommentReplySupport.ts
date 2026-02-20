import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * Migration: Add Video Comment Reply Support
 * 
 * This migration adds support for threaded video comments with the following changes:
 * 1. parentCommentId - Enables reply threading (nullable FK to video_comment.id)
 * 2. isStudentComment - Distinguishes student vs coach comments (boolean, default false)
 * 3. Index on parentCommentId for efficient reply queries
 * 4. Foreign key constraint with CASCADE delete for reply cleanup
 * 
 * The migration is idempotent - it checks for existing columns/constraints before adding them,
 * making it safe to run multiple times or when merging branches.
 */
export class AddVideoCommentReplySupport1760235410169 implements MigrationInterface {
    name = 'AddVideoCommentReplySupport1760235410169'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Check if parentCommentId column already exists
        const parentCommentIdExists = await queryRunner.query(`
            SELECT column_name 
            FROM information_schema.columns 
            WHERE table_name = 'video_comment' 
            AND column_name = 'parentCommentId'
        `);
        
        // Add parentCommentId column for reply threading (only if it doesn't exist)
        if (parentCommentIdExists.length === 0) {
            await queryRunner.query(`ALTER TABLE "video_comment" ADD "parentCommentId" bigint`);
        }
        
        // Check if isStudentComment column already exists
        const isStudentCommentExists = await queryRunner.query(`
            SELECT column_name 
            FROM information_schema.columns 
            WHERE table_name = 'video_comment' 
            AND column_name = 'isStudentComment'
        `);
        
        // Add isStudentComment column to distinguish student vs coach comments (only if it doesn't exist)
        if (isStudentCommentExists.length === 0) {
            await queryRunner.query(`ALTER TABLE "video_comment" ADD "isStudentComment" boolean NOT NULL DEFAULT false`);
        }
        
        // Check if index already exists
        const indexExists = await queryRunner.query(`
            SELECT indexname 
            FROM pg_indexes 
            WHERE tablename = 'video_comment' 
            AND indexname = 'IDX_video_comment_parentCommentId'
        `);
        
        // Create index for efficient reply queries (only if it doesn't exist)
        if (indexExists.length === 0) {
            await queryRunner.query(`CREATE INDEX "IDX_video_comment_parentCommentId" ON "video_comment" ("parentCommentId")`);
        }
        
        // Check if foreign key constraint already exists
        const constraintExists = await queryRunner.query(`
            SELECT constraint_name 
            FROM information_schema.table_constraints 
            WHERE table_name = 'video_comment' 
            AND constraint_name = 'FK_video_comment_parent'
        `);
        
        // Add foreign key constraint for reply threading with CASCADE delete (only if it doesn't exist)
        if (constraintExists.length === 0) {
            await queryRunner.query(`ALTER TABLE "video_comment" ADD CONSTRAINT "FK_video_comment_parent" FOREIGN KEY ("parentCommentId") REFERENCES "video_comment"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        }
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // Check if foreign key constraint exists before dropping
        const constraintExists = await queryRunner.query(`
            SELECT constraint_name 
            FROM information_schema.table_constraints 
            WHERE table_name = 'video_comment' 
            AND constraint_name = 'FK_video_comment_parent'
        `);
        
        if (constraintExists.length > 0) {
            await queryRunner.query(`ALTER TABLE "video_comment" DROP CONSTRAINT "FK_video_comment_parent"`);
        }
        
        // Check if index exists before dropping
        const indexExists = await queryRunner.query(`
            SELECT indexname 
            FROM pg_indexes 
            WHERE tablename = 'video_comment' 
            AND indexname = 'IDX_video_comment_parentCommentId'
        `);
        
        if (indexExists.length > 0) {
            await queryRunner.query(`DROP INDEX "IDX_video_comment_parentCommentId"`);
        }
        
        // Check if columns exist before dropping
        const isStudentCommentExists = await queryRunner.query(`
            SELECT column_name 
            FROM information_schema.columns 
            WHERE table_name = 'video_comment' 
            AND column_name = 'isStudentComment'
        `);
        
        if (isStudentCommentExists.length > 0) {
            await queryRunner.query(`ALTER TABLE "video_comment" DROP COLUMN "isStudentComment"`);
        }
        
        const parentCommentIdExists = await queryRunner.query(`
            SELECT column_name 
            FROM information_schema.columns 
            WHERE table_name = 'video_comment' 
            AND column_name = 'parentCommentId'
        `);
        
        if (parentCommentIdExists.length > 0) {
            await queryRunner.query(`ALTER TABLE "video_comment" DROP COLUMN "parentCommentId"`);
        }
    }
}