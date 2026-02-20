import { MigrationInterface, QueryRunner } from 'typeorm';

export class SubmissionFeedbackComplete1728542394552
  implements MigrationInterface
{
  name = 'SubmissionFeedbackComplete1728542394552';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "submission" ADD "feedbackComplete" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "submission" DROP COLUMN "feedbackComplete"`,
    );
  }
}
