import { MigrationInterface, QueryRunner } from "typeorm";

export class SubmissionAutosaveJsonChange1726750958982 implements MigrationInterface {
    name = 'SubmissionAutosaveJsonChange1726750958982'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "submission" DROP COLUMN "autosaveContent"`);
        await queryRunner.query(`ALTER TABLE "submission" ADD "autosaveContent" jsonb`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "submission" DROP COLUMN "autosaveContent"`);
        await queryRunner.query(`ALTER TABLE "submission" ADD "autosaveContent" text`);
    }

}
