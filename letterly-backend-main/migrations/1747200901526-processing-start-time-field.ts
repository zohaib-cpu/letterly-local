import { MigrationInterface, QueryRunner } from 'typeorm';

export class ProcessingStartTimeField1747200901526
  implements MigrationInterface
{
  name = 'ProcessingStartTimeField1747200901526';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "submission" ADD "processingStartedAt" TIMESTAMP WITH TIME ZONE`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "submission" DROP COLUMN "processingStartedAt"`,
    );
  }
}
