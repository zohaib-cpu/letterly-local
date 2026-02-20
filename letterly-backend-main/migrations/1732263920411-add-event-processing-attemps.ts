import { MigrationInterface, QueryRunner } from "typeorm";

export class AddEventProcessingAttemps1732263920411 implements MigrationInterface {
    name = 'AddEventProcessingAttemps1732263920411'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "event" ADD "processingAttempts" integer NOT NULL DEFAULT '0'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "event" DROP COLUMN "processingAttempts"`);
    }
}
