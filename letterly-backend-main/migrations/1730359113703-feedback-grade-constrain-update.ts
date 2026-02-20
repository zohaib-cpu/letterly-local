import { MigrationInterface, QueryRunner } from "typeorm";

export class FeedbackGradeConstrainUpdate1730359113703 implements MigrationInterface {
    name = 'FeedbackGradeConstrainUpdate1730359113703'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "feedback_grade" DROP CONSTRAINT "CHK_88f897fb291a904b1ee0aca014"`);
        await queryRunner.query(`ALTER TABLE "feedback_knowledge_point" DROP COLUMN "aiGenerated"`);
        await queryRunner.query(`ALTER TABLE "feedback_grade" ADD CONSTRAINT "CHK_5999ff2fa90f4acc87cb87fe83" CHECK ("grade" >= 0 AND "grade" <= 100)`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "feedback_grade" DROP CONSTRAINT "CHK_5999ff2fa90f4acc87cb87fe83"`);
        await queryRunner.query(`ALTER TABLE "feedback_knowledge_point" ADD "aiGenerated" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "feedback_grade" ADD CONSTRAINT "CHK_88f897fb291a904b1ee0aca014" CHECK (((grade >= 0) AND (grade <= 10)))`);
    }

}
