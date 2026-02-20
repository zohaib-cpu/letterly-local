import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserSsoId1749658504579 implements MigrationInterface {
  name = 'UserSsoId1749658504579';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ADD "googleUserId" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "googleUserId"`);
  }
}
