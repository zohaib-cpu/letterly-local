import { MigrationInterface, QueryRunner } from "typeorm";

export class SubmissionNullablePlagiarizedDate1726305151770 implements MigrationInterface {
    name = 'SubmissionNullablePlagiarizedDate1726305151770'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "submission" ALTER COLUMN "plagiarizedDate" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "submission" ALTER COLUMN "plagiarizedDate" SET NOT NULL`);
    }

}
