import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateEmailConstrains1731668665298 implements MigrationInterface {
  name = 'UpdateEmailConstrains1731668665298';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "FK_5058309ae7a11dfd57c64804c27"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "FK_037184e7ed8e0aee4d2e4269ab2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "FK_a7a01365a9a504c4ec3ef23cc74"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "FK_bb3de01d0985127f222d9f84fae"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "REL_5058309ae7a11dfd57c64804c2"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "REL_037184e7ed8e0aee4d2e4269ab"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "REL_a7a01365a9a504c4ec3ef23cc7"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" DROP CONSTRAINT "REL_bb3de01d0985127f222d9f84fa"`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" ADD CONSTRAINT "FK_5058309ae7a11dfd57c64804c27" FOREIGN KEY ("organizationId") REFERENCES "organization"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" ADD CONSTRAINT "FK_037184e7ed8e0aee4d2e4269ab2" FOREIGN KEY ("emailTemplateId") REFERENCES "email_template"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" ADD CONSTRAINT "FK_a7a01365a9a504c4ec3ef23cc74" FOREIGN KEY ("eventId") REFERENCES "event"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "email" ADD CONSTRAINT "FK_bb3de01d0985127f222d9f84fae" FOREIGN KEY ("emailStatusId") REFERENCES "email_status"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
