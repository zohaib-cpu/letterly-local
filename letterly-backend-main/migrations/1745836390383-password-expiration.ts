import { MigrationInterface, QueryRunner } from 'typeorm';

export class PasswordExpiration1745836390383 implements MigrationInterface {
  name = 'PasswordExpiration1745836390383';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ADD "isPasswordExpired" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "isPasswordExpired"`,
    );
  }
}
