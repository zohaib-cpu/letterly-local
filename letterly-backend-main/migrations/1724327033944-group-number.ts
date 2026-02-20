import { MigrationInterface, QueryRunner } from 'typeorm';
import { GROUP_NUMBER } from '../src/user/constants/group-number.contant';
import { DB_TABLES } from '../src/config/db-tables';

export class GroupNumber1724327033944 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(GROUP_NUMBER)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.GROUP_NUMBER} (id, code, "groupNumber") VALUES (${GROUP_NUMBER[key]}, '${key}', '${key}');`,
        );
      });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    Object.keys(GROUP_NUMBER)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `DELETE FROM public.${DB_TABLES.GROUP_NUMBER} WHERE id = ${GROUP_NUMBER[key]};`,
        );
      });
  }
}
