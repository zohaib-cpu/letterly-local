import { MigrationInterface, QueryRunner } from 'typeorm';

export class OrganizationColors1743414212315 implements MigrationInterface {
  name = 'OrganizationColors1743414212315';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "organization" DROP COLUMN "color"`);
    await queryRunner.query(`ALTER TABLE "organization" ADD "colors" jsonb`);
    await queryRunner.query(`ALTER TABLE "organization" DROP COLUMN "css"`);
    await queryRunner.query(`ALTER TABLE "organization" ADD "css" text`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "organization" DROP COLUMN "css"`);
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "css" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "organization" DROP COLUMN "colors"`);
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "color" character varying`,
    );
  }
}
