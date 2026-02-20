import { MigrationInterface, QueryRunner } from "typeorm";

export class AssignmentsActiveFlag1752757036637 implements MigrationInterface {
    name = 'AssignmentsActiveFlag1752757036637'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "assignment" ADD "active" boolean NOT NULL DEFAULT true`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "assignment" DROP COLUMN "active"`);
    }

}
