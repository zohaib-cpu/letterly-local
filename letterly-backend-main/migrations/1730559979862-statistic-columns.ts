import { MigrationInterface, QueryRunner } from 'typeorm';

export class StatisticColumns1730559979862 implements MigrationInterface {
  name = 'StatisticColumns1730559979862';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "statistic" DROP COLUMN "skillImprovedPercentage"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic" ADD "assignmentsOnTimePercentage" integer NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic" ADD "skillImproved" integer NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "statistic" DROP COLUMN "skillImproved"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic" DROP COLUMN "assignmentsOnTimePercentage"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic" ADD "skillImprovedPercentage" integer NOT NULL`,
    );
  }
}
