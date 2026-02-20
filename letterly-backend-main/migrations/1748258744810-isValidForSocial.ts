import { MigrationInterface, QueryRunner } from 'typeorm';

export class IsValidForSocial1748258744810 implements MigrationInterface {
  name = 'IsValidForSocial1748258744810';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "social_login" ADD "isValid" boolean NOT NULL DEFAULT true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "social_login" DROP COLUMN "isValid"`);
  }
}
