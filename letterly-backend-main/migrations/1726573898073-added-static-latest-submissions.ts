import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddedStaticLatestSubmissions1726573898073
  implements MigrationInterface
{
  name = 'AddedStaticLatestSubmissions1726573898073';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment_status" ADD "latestSubmissionId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" ADD "latestFeedbackId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" ADD CONSTRAINT "FK_b9b5f4d3ec9dc17327a33d3b81d" FOREIGN KEY ("latestSubmissionId") REFERENCES "submission"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" ADD CONSTRAINT "FK_e1e2596afe6de26c8ea9fd040f3" FOREIGN KEY ("latestFeedbackId") REFERENCES "submission"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment_status" DROP CONSTRAINT "FK_e1e2596afe6de26c8ea9fd040f3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" DROP CONSTRAINT "FK_b9b5f4d3ec9dc17327a33d3b81d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" DROP COLUMN "latestFeedbackId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "assignment_status" DROP COLUMN "latestSubmissionId"`,
    );
  }
}
