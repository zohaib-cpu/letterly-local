import { MigrationInterface, QueryRunner } from 'typeorm';

export class OrganizationAdditionalImages1743426898528
  implements MigrationInterface
{
  name = 'OrganizationAdditionalImages1743426898528';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" ADD "faviconId" bigint`,
    );
    await queryRunner.query(`ALTER TABLE "organization" ADD "bannerId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "organization" ADD CONSTRAINT "FK_aeffb7b1d4bdd5a759e5e4d8e2a" FOREIGN KEY ("faviconId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" ADD CONSTRAINT "FK_4c44b0e4a6407e91106c15c3d9a" FOREIGN KEY ("bannerId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "organization" DROP CONSTRAINT "FK_4c44b0e4a6407e91106c15c3d9a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP CONSTRAINT "FK_aeffb7b1d4bdd5a759e5e4d8e2a"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "bannerId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "organization" DROP COLUMN "faviconId"`,
    );
  }
}
