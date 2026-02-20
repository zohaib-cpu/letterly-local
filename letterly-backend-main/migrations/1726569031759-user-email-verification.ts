import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserEmailVerification1726569031759 implements MigrationInterface {
  name = 'UserEmailVerification1726569031759';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ADD "emailPendingVerification" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "phonePendingVerification" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "phonePendingVerification"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "emailPendingVerification"`,
    );
  }
}
