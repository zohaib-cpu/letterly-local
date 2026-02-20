import { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameProcessingToProcessingDateTime1725374861573 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn('email', 'processing', 'processingDateTime');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.renameColumn('email', 'processingDateTime', 'processing');
  }
}
