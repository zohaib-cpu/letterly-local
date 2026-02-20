import { MigrationInterface, QueryRunner } from 'typeorm';
import {
  SUBMISSION_STATUS_TYPE,
  SUBMISSION_STATUS_TYPE_COLOR,
} from '../src/assignments/constants/submission-status-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class SubmissionStatusType1724330540272 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(SUBMISSION_STATUS_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.SUBMISSION_STATUS_TYPE} (id, code, "languageId", "submissionStatusTypeName", "color") VALUES (${SUBMISSION_STATUS_TYPE[key]}, '${key}', 1, '${key}', '${SUBMISSION_STATUS_TYPE_COLOR[key]}');`,
        );
      });
  }

  public async down(): Promise<void> {}
}
