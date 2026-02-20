import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class ProcessingFlagForSubmission1727985780414
  implements MigrationInterface
{
  name = 'ProcessingFlagForSubmission1727985780414';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "${DB_TABLES.SUBMISSION}" ADD "processing" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "${DB_TABLES.SUBMISSION}" DROP COLUMN "processing"`,
    );
  }
}
