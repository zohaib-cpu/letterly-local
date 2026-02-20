import { MigrationInterface, QueryRunner } from 'typeorm';

export class KpOrder1733472114879 implements MigrationInterface {
  name = 'KpOrder1733472114879';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" ADD "order" SERIAL NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "knowledge_point" DROP COLUMN "order"`,
    );
  }
}
