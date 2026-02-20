import { MigrationInterface, QueryRunner } from "typeorm";

export class OrganizationUrl1744117103726 implements MigrationInterface {
    name = 'OrganizationUrl1744117103726'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "organization" ADD "frontendUrl" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "organization" DROP COLUMN "frontendUrl"`);
    }

}
