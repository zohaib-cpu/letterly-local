import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserChangesCognito1724828736149 implements MigrationInterface {
  name = 'UserChangesCognito1724828736149';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP COLUMN "passwordExpiration"`,
    );
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "login"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "hashedPassword"`);
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "passwordReset"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" ADD "passwordReset" character varying`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD "hashedPassword" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "user" ADD "login" character varying`);
    await queryRunner.query(
      `ALTER TABLE "user" ADD "passwordExpiration" TIMESTAMP WITH TIME ZONE`,
    );
  }
}
