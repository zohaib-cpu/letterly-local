import { MigrationInterface, QueryRunner } from 'typeorm';

export class MakeOrgLogoOptional1742545545117 implements MigrationInterface {
  name = 'MakeOrgLogoOptional1742545545117';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" ALTER COLUMN "logoId" DROP NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" ALTER COLUMN "logoId" SET NOT NULL`,
    );
  }
}
