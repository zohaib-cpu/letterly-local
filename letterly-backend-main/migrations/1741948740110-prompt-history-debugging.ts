import { MigrationInterface, QueryRunner } from 'typeorm';

export class PromptHistoryDebugging1741948740110 implements MigrationInterface {
  name = 'PromptHistoryDebugging1741948740110';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "prompt_history" ADD "submissionId" integer`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "prompt_history" DROP COLUMN "submissionId"`,
    );
  }
}
