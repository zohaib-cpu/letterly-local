import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCudColumnsKpClassification1740395061074
  implements MigrationInterface
{
  name = 'AddCudColumnsKpClassification1740395061074';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_classification" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_classification" ADD "updatedAt" TIMESTAMP NOT NULL DEFAULT now()`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_classification" ADD "deletedAt" TIMESTAMP`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_classification" DROP COLUMN "deletedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_classification" DROP COLUMN "updatedAt"`,
    );
    await queryRunner.query(
      `ALTER TABLE "knowledge_point_classification" DROP COLUMN "createdAt"`,
    );
  }
}
