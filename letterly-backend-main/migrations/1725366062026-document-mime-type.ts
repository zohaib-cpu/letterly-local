import { MigrationInterface, QueryRunner } from 'typeorm';

export class DocumentMimeType1725366062026 implements MigrationInterface {
  name = 'DocumentMimeType1725366062026';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document" ADD "documentMimeType" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document" DROP COLUMN "documentMimeType"`,
    );
  }
}
