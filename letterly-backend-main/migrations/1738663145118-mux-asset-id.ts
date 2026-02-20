import { MigrationInterface, QueryRunner } from 'typeorm';

export class MuxAssetId1738663145118 implements MigrationInterface {
  name = 'MuxAssetId1738663145118';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document" ADD "videoAssetId" character varying`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document" DROP COLUMN "videoAssetId"`,
    );
  }
}
