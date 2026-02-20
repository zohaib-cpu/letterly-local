import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserPaymentByParent1736843791296 implements MigrationInterface {
  name = 'UserPaymentByParent1736843791296';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user_payment" ADD "parentId" bigint`);
    await queryRunner.query(
      `ALTER TABLE "user_payment" ADD CONSTRAINT "FK_88753a9629c1e7f126361df76d1" FOREIGN KEY ("parentId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user_payment" DROP CONSTRAINT "FK_88753a9629c1e7f126361df76d1"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_payment" DROP COLUMN "parentId"`,
    );
  }
}
