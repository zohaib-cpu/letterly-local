import { MigrationInterface, QueryRunner } from 'typeorm';

export class PromptHistoryUpdate1727355684627 implements MigrationInterface {
  name = 'PromptHistoryUpdate1727355684627';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add the column as nullable first
    await queryRunner.query(
      `ALTER TABLE "prompt_history" ADD "system" character varying`,
    );

    // Update existing rows with a default value
    await queryRunner.query(
      `UPDATE "prompt_history" SET "system" = 'default_system_value'`,
    );

    // Now add the NOT NULL constraint
    await queryRunner.query(
      `ALTER TABLE "prompt_history" ALTER COLUMN "system" SET NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "prompt_history" DROP COLUMN "system"`,
    );
  }
}
