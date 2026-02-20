import { MigrationInterface, QueryRunner } from 'typeorm';

export class SubmissionRetry1733741839621 implements MigrationInterface {
  name = 'SubmissionRetry1733741839621';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "submission" ADD "processingAttempts" integer NOT NULL DEFAULT '0'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "submission" DROP COLUMN "processingAttempts"`,
    );
  }
}
