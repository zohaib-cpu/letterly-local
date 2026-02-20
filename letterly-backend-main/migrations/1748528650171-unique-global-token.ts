import { MigrationInterface, QueryRunner } from 'typeorm';

export class UniqueGlobalToken1748528650171 implements MigrationInterface {
  name = 'UniqueGlobalToken1748528650171';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "user" DROP CONSTRAINT "UQ_433dd85a4be12066850c1139046"`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "global_token_UNIQUE" ON "user" ("globalToken") WHERE "globalToken" IS NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."global_token_UNIQUE"`);
    await queryRunner.query(
      `ALTER TABLE "user" ADD CONSTRAINT "UQ_433dd85a4be12066850c1139046" UNIQUE ("globalToken")`,
    );
  }
}
