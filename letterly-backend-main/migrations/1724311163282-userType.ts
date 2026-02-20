import { MigrationInterface, QueryRunner } from 'typeorm';
import { USER_TYPE } from '../src/user/constants/user-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class UserType1724311163282 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(USER_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.USER_TYPE} (id, code, "userType") VALUES (${USER_TYPE[key]}, '${key}', '${key}');`,
        );
      });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    Object.keys(USER_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `DELETE FROM public.${DB_TABLES.USER_TYPE} WHERE id = ${USER_TYPE[key]};`,
        );
      });
  }
}
