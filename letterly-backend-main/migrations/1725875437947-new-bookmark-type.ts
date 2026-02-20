import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';
import { BOOKMARK_TYPE } from '../src/bookmarks/constants/bookmark-type.constant';

export class NewBookmarkType1725875437947 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.BOOKMARK_TYPE} (code, "languageId", "bookmarkType") VALUES ('${BOOKMARK_TYPE.FOLDER}', 1, 'FOLDER');`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.BOOKMARK_TYPE} WHERE code = ${BOOKMARK_TYPE.FOLDER};`,
    );
  }
}
