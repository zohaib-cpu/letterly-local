import { MigrationInterface, QueryRunner } from 'typeorm';
import { CLASS_TYPE } from '../src/classes/constants/class-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class ClassType1724929398249 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(CLASS_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.CLASS_TYPE} (id, "organizationId", "languageId", "classType") VALUES (${CLASS_TYPE[key]}, 1, 1, '${key}');`,
        );
      });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    Object.keys(CLASS_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `DELETE FROM public.${DB_TABLES.CLASS_TYPE} WHERE id = ${CLASS_TYPE[key]};`,
        );
      });
  }
}
