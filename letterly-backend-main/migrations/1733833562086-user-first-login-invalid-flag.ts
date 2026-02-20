import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserFirstLoginInvalidFlag1733833562086
  implements MigrationInterface
{
  name = 'UserFirstLoginInvalidFlag1733833562086';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ALTER COLUMN "isFirstLogin" SET DEFAULT true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ALTER COLUMN "isFirstLogin" SET DEFAULT false`,
    );
  }
}
