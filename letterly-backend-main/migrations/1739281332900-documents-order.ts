import { MigrationInterface, QueryRunner } from 'typeorm';

export class DocumentsOrder1739281332900 implements MigrationInterface {
  name = 'DocumentsOrder1739281332900';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document" ALTER COLUMN "order" DROP DEFAULT`,
    );
    await queryRunner.query(`DROP SEQUENCE "document_order_seq"`);
    await queryRunner.query(
      `ALTER TABLE "document" ALTER COLUMN "order" SET DEFAULT '0'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document" ALTER COLUMN "order" DROP DEFAULT`,
    );
    await queryRunner.query(
      `CREATE SEQUENCE IF NOT EXISTS "document_order_seq" OWNED BY "document"."order"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document" ALTER COLUMN "order" SET DEFAULT nextval('"document_order_seq"')`,
    );
  }
}
