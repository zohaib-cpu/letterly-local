import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserChanges1724847241701 implements MigrationInterface {
  name = 'UserChanges1724847241701';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_phone" DROP CONSTRAINT "UQ_88b90c8d95eafd80b0af3726743"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_4bc7108e6674f725e56757f67da"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_938c49963d93873cdec6ae0c993"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "UQ_4bc7108e6674f725e56757f67da" UNIQUE ("userEmailId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "UQ_938c49963d93873cdec6ae0c993" UNIQUE ("userPhoneId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_4bc7108e6674f725e56757f67da" FOREIGN KEY ("userEmailId") REFERENCES "user_email"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_938c49963d93873cdec6ae0c993" FOREIGN KEY ("userPhoneId") REFERENCES "user_phone"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_938c49963d93873cdec6ae0c993"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "FK_4bc7108e6674f725e56757f67da"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "UQ_938c49963d93873cdec6ae0c993"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "UQ_4bc7108e6674f725e56757f67da"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_938c49963d93873cdec6ae0c993" FOREIGN KEY ("userPhoneId") REFERENCES "user_phone"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "FK_4bc7108e6674f725e56757f67da" FOREIGN KEY ("userEmailId") REFERENCES "user_email"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_phone" ADD CONSTRAINT "UQ_88b90c8d95eafd80b0af3726743" UNIQUE ("phoneNumber")`,
    );
  }
}
