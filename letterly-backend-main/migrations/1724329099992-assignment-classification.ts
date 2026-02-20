import { MigrationInterface, QueryRunner } from 'typeorm';
import { ASSIGNMENT_CLASSIFICATION } from '../src/assignments/constants/assignment-classification.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class AssignmentClassification1724329099992
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(ASSIGNMENT_CLASSIFICATION)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.ASSIGNMENT_CLASSIFICATION} (id, code, "assignmentType") VALUES (${ASSIGNMENT_CLASSIFICATION[key]}, '${key}', '${key}');`,
        );
      });
  }

  public async down(): Promise<void> {}
}
