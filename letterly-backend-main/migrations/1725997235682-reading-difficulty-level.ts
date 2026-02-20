import { MigrationInterface, QueryRunner } from 'typeorm';
import { READING_DIFFICULTY_LEVEL } from '../src/assignments/constants/reading-difficulty-level.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class ReadingDifficultyLevel1725997235682 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(READING_DIFFICULTY_LEVEL)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.READING_DIFFICULTY_LEVEL} (id, code, level, "languageId", "description") VALUES (${READING_DIFFICULTY_LEVEL[key]}, '${READING_DIFFICULTY_LEVEL[key]}', '${READING_DIFFICULTY_LEVEL[key]}', 1, '${key}');`,
        );
      });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    Object.keys(READING_DIFFICULTY_LEVEL)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `DELETE FROM public.${DB_TABLES.READING_DIFFICULTY_LEVEL} WHERE code = '${READING_DIFFICULTY_LEVEL[key]}';`,
        );
      });
  }
}
