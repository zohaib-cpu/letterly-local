import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';
import { DOCUMENT_LINK_ID_TYPE } from '../src/documents/constants/document-link-id-type.constant';

export class DocumentLinkIdType1725031015310 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    Object.keys(DOCUMENT_LINK_ID_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `INSERT INTO public.${DB_TABLES.DOCUMENT_LINK_ID_TYPE} (id, code, "languageId", "documentLinkIdTypeName") VALUES (${DOCUMENT_LINK_ID_TYPE[key]}, '${key}', 1, '${key}');`,
        );
      });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    Object.keys(DOCUMENT_LINK_ID_TYPE)
      .filter((v) => isNaN(Number(v)))
      .forEach(async (key) => {
        await queryRunner.query(
          `DELETE FROM public.${DB_TABLES.DOCUMENT_LINK_ID_TYPE} WHERE id = ${DOCUMENT_LINK_ID_TYPE[key]};`,
        );
      });
  }
}
