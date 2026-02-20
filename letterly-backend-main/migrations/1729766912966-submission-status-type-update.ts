import { MigrationInterface, QueryRunner } from 'typeorm';
import {
  SUBMISSION_STATUS_TYPE,
  SUBMISSION_STATUS_TYPE_COLOR,
} from '../src/assignments/constants/submission-status-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class SubmissionStatusTypeUpdate1729766912966
  implements MigrationInterface
{
  name = 'SubmissionStatusTypeUpdate1729766912966';

  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(SUBMISSION_STATUS_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        const displayName = key
          .replace(/_/g, ' ')
          .toLowerCase()
          .replace(/\b\w/g, (c) => c.toUpperCase());
        await queryRunner.query(`
            INSERT INTO "${DB_TABLES.SUBMISSION_STATUS_TYPE}" ("id", "code", "languageId", "submissionStatusTypeName")
            VALUES 
            (${SUBMISSION_STATUS_TYPE[key]}, '${key}', 1,'${displayName}')
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED.code, "languageId" = EXCLUDED."languageId", "submissionStatusTypeName" = EXCLUDED."submissionStatusTypeName"
          `);
      });
  }

  public async down(): Promise<void> {}
}
