import { MigrationInterface, QueryRunner } from 'typeorm';

export class UrlShortener1743080498989 implements MigrationInterface {
  name = 'UrlShortener1743080498989';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "url" ("id" BIGSERIAL NOT NULL, "code" character varying(8) NOT NULL, "url" character varying(255) NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, CONSTRAINT "PK_7421088122ee64b55556dfc3a91" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "url_code_UNIQUE" ON "url" ("code") `,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."url_code_UNIQUE"`);
    await queryRunner.query(`DROP TABLE "url"`);
  }
}
