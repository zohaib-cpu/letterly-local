import { MigrationInterface, QueryRunner } from "typeorm";

export class SubmissionAutosaveContent1726304976643 implements MigrationInterface {
    name = 'SubmissionAutosaveContent1726304976643'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "submission" ADD "autosaveContent" text`);
        await queryRunner.query(`ALTER TABLE "submission" ALTER COLUMN "feedbackDue" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "submission" ALTER COLUMN "feedbackDue" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "submission" DROP COLUMN "autosaveContent"`);
    }

}
