import { MigrationInterface, QueryRunner } from 'typeorm';
import { DOCUMENT_ACCESS_PERMISSION } from '../src/documents/constants/document-access-permission.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class DocumentAccessPermission1724924202668
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(DOCUMENT_ACCESS_PERMISSION)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.DOCUMENT_ACCESS_PERMISSION} (id, code, "languageId", "documentAccessPermissionName") VALUES (${DOCUMENT_ACCESS_PERMISSION[key]}, '${key}', 1, '${key}');`,
        );
      });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    Object.keys(DOCUMENT_ACCESS_PERMISSION)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `DELETE FROM public.${DB_TABLES.DOCUMENT_ACCESS_PERMISSION} WHERE id = ${DOCUMENT_ACCESS_PERMISSION[key]};`,
        );
      });
  }
}
