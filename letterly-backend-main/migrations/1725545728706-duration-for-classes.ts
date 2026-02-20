import { MigrationInterface, QueryRunner } from 'typeorm';

export class DurationForClasses1725545728706 implements MigrationInterface {
  name = 'DurationForClasses1725545728706';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Do the deployment!
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "duration"`);
    await queryRunner.query(
      `ALTER TABLE "class" ADD "duration" integer NOT NULL DEFAULT 0`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "duration"`);
    await queryRunner.query(
      `ALTER TABLE "class" ADD "duration" character varying NOT NULL`,
    );
  }
}
