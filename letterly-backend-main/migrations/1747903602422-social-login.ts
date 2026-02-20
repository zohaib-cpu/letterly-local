import { MigrationInterface, QueryRunner } from 'typeorm';

export class SocialLogin1747903602422 implements MigrationInterface {
  name = 'SocialLogin1747903602422';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "social_login" ("id" BIGSERIAL NOT NULL, "hash" character varying NOT NULL, "userTypeId" integer NOT NULL, "organizationSlug" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, CONSTRAINT "UQ_4548f6fe776c6d87d327789aa82" UNIQUE ("hash"), CONSTRAINT "PK_2bdf71561052225eff3012ba1fd" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "social_login"`);
  }
}
