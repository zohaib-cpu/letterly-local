import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserCalcAge1724365262925 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_1f733a5afe903d02a44d93bd2a" ON "class" ("organizationId", "className") WHERE "deletedAt" IS NULL`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "IDX_0f496f31bb16f2082c96f40fc3" ON "class_topic" ("organizationId", "classId") WHERE "deletedAt" IS NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_0f496f31bb16f2082c96f40fc3"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_1f733a5afe903d02a44d93bd2a"`,
    );
  }
}
