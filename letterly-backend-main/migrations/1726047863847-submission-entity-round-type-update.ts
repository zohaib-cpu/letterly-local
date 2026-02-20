import { MigrationInterface, QueryRunner } from "typeorm";

export class SubmissionEntityRoundTypeUpdate1726047863847 implements MigrationInterface {
    name = 'SubmissionEntityRoundTypeUpdate1726047863847'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "submission_type" DROP COLUMN "round"`);
        await queryRunner.query(`ALTER TABLE "submission_type" ADD "round" integer NOT NULL DEFAULT '1'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "submission_type" DROP COLUMN "round"`);
        await queryRunner.query(`ALTER TABLE "submission_type" ADD "round" character varying NOT NULL DEFAULT '1'`);
    }

}
