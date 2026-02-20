import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserLinkHash1734698401286 implements MigrationInterface {
  name = 'UserLinkHash1734698401286';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "user_link" ADD "hash" text`);
    await queryRunner.query(
      `CREATE UNIQUE INDEX "user_link_hash_UNIQUE" ON "user_link" ("hash") WHERE hash IS NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."user_link_hash_UNIQUE"`);
    await queryRunner.query(`ALTER TABLE "user_link" DROP COLUMN "hash"`);
  }
}
