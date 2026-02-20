import { MigrationInterface, QueryRunner } from 'typeorm';

export class NewUserType1742468585922 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO "public"."user_type" ("id", "code", "userType") VALUES (7, 'LETTERLY_ADMINISTRATOR', 'LETTERLY_ADMINISTRATOR') ON CONFLICT ("id") DO UPDATE SET "code" = EXCLUDED."code", "userType" = EXCLUDED."userType"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM "public"."user_type" WHERE "id" = 7`);
  }
}
