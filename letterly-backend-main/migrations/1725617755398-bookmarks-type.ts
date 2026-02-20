import { MigrationInterface, QueryRunner } from 'typeorm';
import { BOOKMARK_TYPE } from '../src/bookmarks/constants/bookmark-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class BookmarksType1725617755398 implements MigrationInterface {
  name = 'BookmarksType1725617755398';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "bookmark_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "bookmarkType" character varying NOT NULL DEFAULT 'other', "languageId" bigint, CONSTRAINT "PK_618b152f682c5febaacb218aa3f" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark" ADD "bookmarkRelationId" integer`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark" ADD "bookmarkTypeId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark_type" ADD CONSTRAINT "FK_83bdfcbba38fa5cddcbc07a3779" FOREIGN KEY ("languageId") REFERENCES "language"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark" ADD CONSTRAINT "FK_1b5a0ad5237225a019f9b65c1d3" FOREIGN KEY ("bookmarkTypeId") REFERENCES "bookmark_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );

    Object.keys(BOOKMARK_TYPE).forEach(async (key, index) => {
      await queryRunner.query(
        `INSERT INTO public.${DB_TABLES.BOOKMARK_TYPE} (id, code, "languageId", "bookmarkType") VALUES (${index + 1}, '${BOOKMARK_TYPE[key]}', 1, '${key}');`,
      );
    });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "bookmark" DROP CONSTRAINT "FK_1b5a0ad5237225a019f9b65c1d3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark_type" DROP CONSTRAINT "FK_83bdfcbba38fa5cddcbc07a3779"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark" DROP COLUMN "bookmarkTypeId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "bookmark" DROP COLUMN "bookmarkRelationId"`,
    );
    await queryRunner.query(`DROP TABLE "bookmark_type"`);
  }
}
