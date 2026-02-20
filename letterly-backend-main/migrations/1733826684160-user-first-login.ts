import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserFirstLogin1733826684160 implements MigrationInterface {
  name = 'UserFirstLogin1733826684160';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ADD "isFirstLogin" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "isFirstLogin"`);
  }
}
