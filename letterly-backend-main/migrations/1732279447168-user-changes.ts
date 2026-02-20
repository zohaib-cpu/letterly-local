import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserChanges1732279447168 implements MigrationInterface {
  name = 'UserChanges1732279447168';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_note" DROP CONSTRAINT "FK_f15040ab24b830e452c10d34eb6"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" DROP CONSTRAINT "REL_f15040ab24b830e452c10d34eb"`,
    );
    await queryRunner.query(`ALTER TABLE "user_note" DROP COLUMN "authorIdId"`);
    await queryRunner.query(`ALTER TABLE "user_note" ADD "authorId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "user_note" DROP CONSTRAINT "FK_236dbd155cee61376a015913576"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" DROP CONSTRAINT "REL_236dbd155cee61376a01591357"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" ADD CONSTRAINT "FK_236dbd155cee61376a015913576" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" ADD CONSTRAINT "FK_071db9921110b2fe5d57cb70f9d" FOREIGN KEY ("authorId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_note" DROP CONSTRAINT "FK_071db9921110b2fe5d57cb70f9d"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" DROP CONSTRAINT "FK_236dbd155cee61376a015913576"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" ADD CONSTRAINT "REL_236dbd155cee61376a01591357" UNIQUE ("userId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" ADD CONSTRAINT "FK_236dbd155cee61376a015913576" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(`ALTER TABLE "user_note" DROP COLUMN "authorId"`);
    await queryRunner.query(`ALTER TABLE "user_note" ADD "authorIdId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "user_note" ADD CONSTRAINT "REL_f15040ab24b830e452c10d34eb" UNIQUE ("authorIdId")`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_note" ADD CONSTRAINT "FK_f15040ab24b830e452c10d34eb6" FOREIGN KEY ("authorIdId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }
}
