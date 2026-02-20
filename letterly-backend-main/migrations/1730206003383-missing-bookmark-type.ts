import { MigrationInterface, QueryRunner } from 'typeorm';
import { BOOKMARK_TYPE } from '../src/bookmarks/constants/bookmark-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class MissingBookmarkType1730206003383 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO "public"."bookmark_type" ("id", "code", "bookmarkType", "languageId") 
         SELECT 4, '${BOOKMARK_TYPE.ASSIGNMENT}', 'ASSIGNMENT', 1
         WHERE NOT EXISTS (
           SELECT 1 FROM "public"."bookmark_type" WHERE "code" = '${BOOKMARK_TYPE.ASSIGNMENT}'
         );`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM "public"."bookmark_type" WHERE "code" = '${BOOKMARK_TYPE.ASSIGNMENT}';`,
    );
  }
}
