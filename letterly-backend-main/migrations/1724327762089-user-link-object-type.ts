import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';
import { USER_LINK_OBJECT_TYPE } from '../src/user/constants/user-link-object-type.constant';

export class UserLinkObjectType1724327762089 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(USER_LINK_OBJECT_TYPE).forEach(async (key, index) => {
      await queryRunner.query(
        `INSERT INTO public.${DB_TABLES.USER_LINK_OBJECT_TYPE} (id, code, "objectType") VALUES (${index + 1}, '${USER_LINK_OBJECT_TYPE[key]}', '${key}');`,
      );
    });
  }

  public async down(): Promise<void> {}
}
