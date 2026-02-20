import { MigrationInterface, QueryRunner } from 'typeorm';

export class RobotsTxt1747656723999 implements MigrationInterface {
  name = 'RobotsTxt1747656723999';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "organization" ADD "robotsTxt" text`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "robotsTxt"`,
    );
  }
}
