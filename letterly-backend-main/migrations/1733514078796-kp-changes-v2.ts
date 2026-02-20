import { MigrationInterface, QueryRunner } from 'typeorm';

export class KpChangesV21733514078796 implements MigrationInterface {
  name = 'KpChangesV21733514078796';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" ADD "deletedAt" TIMESTAMP`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" DROP COLUMN "deletedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" DROP COLUMN "updatedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" DROP COLUMN "createdAt"`,
    );
  }
}
