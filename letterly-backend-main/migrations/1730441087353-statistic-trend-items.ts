import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class StatisticTrendItems1730441087353 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        INSERT INTO public.${DB_TABLES.STATISTIC_TREND_ITEM} (
        "id", "code", "statisticTrendItem", "numberRollingPeriod", "numberRollingPeriodDefinition", "dateType", "createdAt", "updatedAt", "organizationId", "studentId"
        ) VALUES
            (1, 'WORD_WRITTEN', 'Word written', 30, 'DAYS', 'INTEGER', '2024-10-16 06:06:01.488441', '2024-10-16 06:06:01.488441', 1, NULL),
            (2, 'NUMBER_ASSIGNMENTS', 'Number of assignments', 30, 'DAYS', 'INTEGER', '2024-10-16 06:06:44.119137', '2024-10-16 06:06:44.119137', 1, NULL),
            (3, 'TIME_SPENT', 'Time spent studying', 30, 'DAYS', 'INTEGER', '2024-10-16 06:10:44.877075', '2024-10-16 06:10:44.877075', 1, NULL),
            (4, 'AVERAGE_GRADE', 'Average grade', 30, 'DAYS', 'PERCENTAGE', '2024-10-16 06:10:44.877076', '2024-10-16 06:10:44.877075', 1, NULL),
            (5, 'FEEDBACK_REVISED', 'Feedback revised', 30, 'DAYS', 'PERCENTAGE', '2024-10-16 06:10:44.877077', '2024-10-16 06:10:44.877075', 1, NULL),
            (6, 'SKILL_IMPROVEMENT', 'Skills improvement', 30, 'DAYS', 'INTEGER', '2024-10-19 07:12:39.336834', '2024-10-19 07:12:39.336834', 1, NULL),
            (7, 'ARTICLES_PUBLISHED', 'Articles published', 30, 'DAYS', 'INTEGER', '2024-10-19 07:13:07.192029', '2024-10-19 07:13:07.192029', 1, NULL),
            (8, 'ASSIGNMENTS_COMPLETED', 'Assignments completed on time', 30, 'DAYS', 'PERCENTAGE', '2024-10-19 07:13:07.336834', '2024-10-19 07:13:07.192029', 1, NULL);
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
