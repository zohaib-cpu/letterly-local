import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class Data1721982831928 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.LANGUAGE} (id, code, "applicationSupportsLanguage", "languageName", "languageCode") VALUES (1, 'EN', true, 'English', 'en');`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
