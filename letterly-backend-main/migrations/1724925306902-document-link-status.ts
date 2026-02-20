import { MigrationInterface, QueryRunner } from 'typeorm';
import { DOCUMENT_LINK_STATUS_TYPE } from '../src/documents/constants/document-link-status-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class DocumentLinkStatus1724925306902 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(DOCUMENT_LINK_STATUS_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.DOCUMENT_LINK_STATUS_TYPE} (id, code, "languageId", "documentLinkStatusType") VALUES (${DOCUMENT_LINK_STATUS_TYPE[key]}, '${key}', 1, '${key}');`,
        );
      });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    Object.keys(DOCUMENT_LINK_STATUS_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `DELETE FROM public.${DB_TABLES.DOCUMENT_LINK_STATUS_TYPE} WHERE id = ${DOCUMENT_LINK_STATUS_TYPE[key]};`,
        );
      });
  }
}
