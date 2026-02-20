import { MigrationInterface, QueryRunner } from 'typeorm';

export class ViralLoopsTable1740422271351 implements MigrationInterface {
  name = 'ViralLoopsTable1740422271351';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "viral_loops" ("id" BIGSERIAL NOT NULL, "referrer" character varying(255) NOT NULL, "referralCode" character varying(255) NOT NULL, "purchaser" character varying(255) NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_13d4093e124f0f380c90ca19f5a" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "viral_loops"`);
  }
}
