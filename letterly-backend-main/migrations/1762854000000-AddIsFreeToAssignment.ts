import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddIsFreeToAssignment1762854000000 implements MigrationInterface {
  name = 'AddIsFreeToAssignment1762854000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD "isFree" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP COLUMN "isFree"`,
    );
  }
}

