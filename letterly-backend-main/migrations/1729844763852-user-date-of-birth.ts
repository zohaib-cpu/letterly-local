import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserDateOfBirth1729844763852 implements MigrationInterface {
  name = 'UserDateOfBirth1729844763852';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "dateOfBirth"`);
    await queryRunner.query(`ALTER TABLE "user" ADD "dateOfBirth" date`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "dateOfBirth"`);
    await queryRunner.query(`ALTER TABLE "user" ADD "dateOfBirth" TIMESTAMP`);
  }
}
