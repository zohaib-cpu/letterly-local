import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedClassIsTemplate1741804504179 implements MigrationInterface {
  name = 'AddedClassIsTemplate1741804504179';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class" ADD "isTemplate" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "isTemplate"`);
  }
}
