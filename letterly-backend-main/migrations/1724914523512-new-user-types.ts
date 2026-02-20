import { MigrationInterface, QueryRunner } from 'typeorm';
import { USER_TYPE } from '../src/user/constants/user-type.constant';
import { DB_TABLES } from '../src/config/db-tables';
import { DOCUMENT_TYPE } from '../src/documents/constants/document-type.constant';

export class NewUserTypes1724914523512 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM public.${DB_TABLES.USER_TYPE};`);

    Object.keys(USER_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.USER_TYPE} (id, code, "userType") VALUES (${USER_TYPE[key]}, '${key}', '${key}');`,
        );
      });

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.FILE_EXTENSION} (code, "fileExtension", "userTypeId", "documentTypeId") VALUES ('png', 'png', ${USER_TYPE.STUDENT}, ${DOCUMENT_TYPE.IMAGE});`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.FILE_EXTENSION} (code, "fileExtension", "userTypeId", "documentTypeId") VALUES ('jpg', 'jpg', ${USER_TYPE.STUDENT}, ${DOCUMENT_TYPE.IMAGE});`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.FILE_EXTENSION} (code, "fileExtension", "userTypeId", "documentTypeId") VALUES ('jpeg', 'jpeg', ${USER_TYPE.STUDENT}, ${DOCUMENT_TYPE.IMAGE});`,
    );
  }

  public async down(): Promise<void> {}
}
