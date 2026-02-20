import { MigrationInterface, QueryRunner } from 'typeorm';
import { USER_LINK_STATUS } from '../src/user/constants/user-link-status.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class UserLinkStatus1725281221412 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(USER_LINK_STATUS)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.USER_LINK_STATUS} (id, code, status) VALUES (${USER_LINK_STATUS[key]}, '${key}', '${key}');`,
        );
      });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    Object.keys(USER_LINK_STATUS)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `DELETE FROM public.${DB_TABLES.USER_LINK_STATUS} WHERE id = ${USER_LINK_STATUS[key]};`,
        );
      });
  }
}
