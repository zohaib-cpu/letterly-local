import { MigrationInterface, QueryRunner } from 'typeorm';

export class SppDbChanges1751377853328 implements MigrationInterface {
  name = 'SppDbChanges1751377853328';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "program" ADD "purchasable" boolean NOT NULL DEFAULT true`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" ADD "courseSubName" character varying`,
    );
    await queryRunner.query(`ALTER TABLE "course" ADD "largePictureId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "course" ADD CONSTRAINT "FK_c5b1f5d4adce9d6753368353640" FOREIGN KEY ("largePictureId") REFERENCES "document"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "course" DROP CONSTRAINT "FK_c5b1f5d4adce9d6753368353640"`,
    );
    await queryRunner.query(
      `ALTER TABLE "course" DROP COLUMN "largePictureId"`,
    );
    await queryRunner.query(`ALTER TABLE "course" DROP COLUMN "courseSubName"`);
    await queryRunner.query(`ALTER TABLE "program" DROP COLUMN "purchasable"`);
  }
}
