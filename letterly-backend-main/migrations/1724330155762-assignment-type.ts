import { MigrationInterface, QueryRunner } from 'typeorm';
import { ASSIGNMENT_TYPE } from '../src/assignments/constants/assignment-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class AssignmentType1724330155762 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(ASSIGNMENT_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.ASSIGNMENT_TYPE} (id, code, "languageId", "assignmentType", "requireSubmission") VALUES (${ASSIGNMENT_TYPE[key]}, '${key}', 1, '${key}', true);`,
        );
      });
  }

  public async down(): Promise<void> {}
}
