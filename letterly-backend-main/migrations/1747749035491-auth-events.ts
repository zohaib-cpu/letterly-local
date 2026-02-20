import { MigrationInterface, QueryRunner } from 'typeorm';

export class AuthEvents1747749035491 implements MigrationInterface {
  name = 'AuthEvents1747749035491';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "auth_event" ("id" BIGSERIAL NOT NULL, "event" text NOT NULL, "organization" text, "user" text, "data" jsonb, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_20130748591e99a3c2e35d9a074" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "auth_event"`);
  }
}
