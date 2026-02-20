import { MigrationInterface, QueryRunner } from 'typeorm';

export class MakeOrgColorOptional1742535351902 implements MigrationInterface {
  name = 'MakeOrgColorOptional1742535351902';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" ALTER COLUMN "color" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" ALTER COLUMN "color" SET NOT NULL`,
    );
  }
}
