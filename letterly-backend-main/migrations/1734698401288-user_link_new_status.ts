import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';
import { USER_LINK_STATUS } from '../src/user/constants/user-link-status.constant';

export class UserLinkNewStatus1734698401288 implements MigrationInterface {
  name = 'UserLinkNewStatus1734698401288';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.USER_LINK_STATUS} (id, code, status) VALUES (${USER_LINK_STATUS.PENDING}, 'PENDING', 'PENDING')
       ON CONFLICT (id) DO UPDATE SET code = EXCLUDED.code, status = EXCLUDED.status;`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
