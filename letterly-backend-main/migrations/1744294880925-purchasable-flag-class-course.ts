import { MigrationInterface, QueryRunner } from 'typeorm';

export class PurchasableFlagClassCourse1744294880925
  implements MigrationInterface
{
  name = 'PurchasableFlagClassCourse1744294880925';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "class" ADD "purchasable" boolean NOT NULL DEFAULT true`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ADD "purchasable" boolean NOT NULL DEFAULT true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "course" DROP COLUMN "purchasable"`);
    await queryRunner.query(`ALTER TABLE "class" DROP COLUMN "purchasable"`);
  }
}
