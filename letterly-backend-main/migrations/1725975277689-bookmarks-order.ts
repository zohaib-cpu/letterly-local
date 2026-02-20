import { MigrationInterface, QueryRunner } from 'typeorm';

export class BookmarksOrder1725975277689 implements MigrationInterface {
  name = 'BookmarksOrder1725975277689';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "bookmark" ADD "order" integer DEFAULT '0'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "bookmark" DROP COLUMN "order"`);
  }
}
