import { MigrationInterface, QueryRunner } from 'typeorm';
import { SUBMISSION_TYPE_USAGE_TYPE } from '../src/assignments/constants/submission-type-usage-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class SubmissionTypeUsageType1724330344547
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(SUBMISSION_TYPE_USAGE_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.SUBMISSION_TYPE_USAGE_TYPE} (id, code, "languageId", "submissionTypeUsageName") VALUES (${SUBMISSION_TYPE_USAGE_TYPE[key]}, '${key}', 1, '${key}');`,
        );
      });
  }

  public async down(): Promise<void> {}
}
