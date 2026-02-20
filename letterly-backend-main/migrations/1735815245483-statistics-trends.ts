import { MigrationInterface, QueryRunner } from 'typeorm';

export class StatisticTrends1735815245483 implements MigrationInterface {
  name = 'StatisticTrends1735815245483';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "statistic_rubric" DROP CONSTRAINT IF EXISTS "statistic_rubric_statisticId_fkey"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_rubric" DROP CONSTRAINT IF EXISTS "FK_7f3e181432f36ef66309cf7bedf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_rubric" ADD CONSTRAINT "FK_7f3e181432f36ef66309cf7bedf" FOREIGN KEY ("statisticId") REFERENCES "statistic"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "statistic_rubric" DROP CONSTRAINT IF EXISTS "FK_7f3e181432f36ef66309cf7bedf"`,
    );
    await queryRunner.query(
      `ALTER TABLE "statistic_rubric" ADD CONSTRAINT "statistic_rubric_statisticId_fkey" FOREIGN KEY ("statisticId") REFERENCES "statistic"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
