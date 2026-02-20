import { MigrationInterface, QueryRunner } from 'typeorm';

export class OrganizationCloning1741339539736 implements MigrationInterface {
  name = 'OrganizationCloning1741339539736';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "isTemplate" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "isTemplate"`,
    );
  }
}
