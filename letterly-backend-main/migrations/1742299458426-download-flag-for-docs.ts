import { MigrationInterface, QueryRunner } from 'typeorm';

export class DownloadFlagForDocs1742299458426 implements MigrationInterface {
  name = 'DownloadFlagForDocs1742299458426';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document" ADD "isDownloadable" boolean NOT NULL DEFAULT true`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document" DROP COLUMN "isDownloadable"`,
    );
  }
}
