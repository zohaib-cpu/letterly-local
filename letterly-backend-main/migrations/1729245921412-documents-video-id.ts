import { MigrationInterface, QueryRunner } from 'typeorm';

export class DocumentsVideoId1729245921412 implements MigrationInterface {
  name = 'DocumentsVideoId1729245921412';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document" ADD "videoId" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "document" DROP COLUMN "videoId"`);
  }
}
