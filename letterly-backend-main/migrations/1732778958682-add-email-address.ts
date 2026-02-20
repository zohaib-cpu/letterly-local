import { MigrationInterface, QueryRunner } from "typeorm";

export class AddEmailAddress1732778958682 implements MigrationInterface {
    name = 'AddEmailAddress1732778958682'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "email" ADD "emailAddress" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "email" DROP COLUMN "emailAddress"`);
    }

}
