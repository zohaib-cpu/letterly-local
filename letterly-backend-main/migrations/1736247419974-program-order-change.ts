import { MigrationInterface, QueryRunner } from 'typeorm';

export class ProgramOrderChange1736247419974 implements MigrationInterface {
  name = 'ProgramOrderChange1736247419974';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "program" ALTER COLUMN "order" DROP DEFAULT`,
    );
    await queryRunner.query(`DROP SEQUENCE "program_order_seq"`);
    await queryRunner.query(
      `ALTER TABLE "program" ALTER COLUMN "order" SET DEFAULT '0'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "program" ALTER COLUMN "order" DROP DEFAULT`,
    );
    await queryRunner.query(
      `CREATE SEQUENCE IF NOT EXISTS "program_order_seq" OWNED BY "program"."order"`,
    );
    await queryRunner.query(
      `ALTER TABLE "program" ALTER COLUMN "order" SET DEFAULT nextval('"program_order_seq"')`,
    );
  }
}
