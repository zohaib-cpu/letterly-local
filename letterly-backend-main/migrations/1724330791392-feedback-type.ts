import { MigrationInterface, QueryRunner } from 'typeorm';
import { FEEDBACK_TYPE } from '../src/assignments/constants/feedback-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class FeedbackType1724330791392 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(FEEDBACK_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.FEEDBACK_TYPE} (id, code, "languageId", "feedbackType") VALUES (${FEEDBACK_TYPE[key]}, '${key}', 1, '${key}');`,
        );
      });
  }

  public async down(): Promise<void> {}
}
