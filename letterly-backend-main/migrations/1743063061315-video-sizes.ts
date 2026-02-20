import { MigrationInterface, QueryRunner } from 'typeorm';

export class VideoSizes1743063061315 implements MigrationInterface {
  name = 'VideoSizes1743063061315';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "videoMaxFileSize" bigint NOT NULL DEFAULT '10737418240'`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "documentMaxFileSize" bigint NOT NULL DEFAULT '200000000'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "documentMaxFileSize"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "videoMaxFileSize"`,
    );
  }
}
