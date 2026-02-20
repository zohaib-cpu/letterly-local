import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';
import { DOCUMENT_TYPE } from '../src/documents/constants/document-type.constant';

export class DocumentTypes1724869407135 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.DOCUMENT_TYPE} (id, code, "languageId", "documentTypeName", "fileExtensions", "contentDisposition", icon) VALUES (${DOCUMENT_TYPE.IMAGE}, 'IMAGE', 1, 'Image', ARRAY['jpg', 'jpeg', 'png'], 'inline', 'image-icon');`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.DOCUMENT_TYPE}  (id, code, "languageId", "documentTypeName", "fileExtensions", "contentDisposition", icon) VALUES (${DOCUMENT_TYPE.WORD}, 'WORD', 1, 'Word Document', ARRAY['doc', 'docx'], 'attachment', 'word-icon');`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.DOCUMENT_TYPE}  (id, code, "languageId", "documentTypeName", "fileExtensions", "contentDisposition", icon) VALUES (${DOCUMENT_TYPE.POWERPOINT}, 'POWERPOINT', 1, 'PowerPoint Presentation', ARRAY['ppt', 'pptx'], 'attachment', 'powerpoint-icon');`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.DOCUMENT_TYPE}  (id, code, "languageId", "documentTypeName", "fileExtensions", "contentDisposition", icon) VALUES (${DOCUMENT_TYPE.PDF}, 'PDF', 1, 'PDF Document', ARRAY['pdf'], 'inline', 'pdf-icon');`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.DOCUMENT_TYPE}  (id, code, "languageId", "documentTypeName", "fileExtensions", "contentDisposition", icon) VALUES (${DOCUMENT_TYPE.JSON}, 'JSON', 1, 'JSON Document', ARRAY['json'], 'inline', 'json-icon');`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.DOCUMENT_TYPE}  (id, code, "languageId", "documentTypeName", "fileExtensions", "contentDisposition", icon) VALUES (${DOCUMENT_TYPE.URL}, 'URL', 1, 'URL Document', ARRAY['url'], 'inline', 'url-icon');`,
    );

    await queryRunner.query(
      `INSERT INTO public.${DB_TABLES.DOCUMENT_TYPE}  (id, code, "languageId", "documentTypeName", "fileExtensions", "contentDisposition", icon) VALUES (${DOCUMENT_TYPE.MOVIE}, 'MOVIE', 1, 'Movie Document', ARRAY['mp4'], 'inline', 'movie-icon');`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.DOCUMENT_TYPE}  WHERE code = 'IMAGE' AND "languageId" = 1;`,
    );

    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.DOCUMENT_TYPE}  WHERE code = 'WORD' AND "languageId" = 1;`,
    );

    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.DOCUMENT_TYPE}  WHERE code = 'POWERPOINT' AND "languageId" = 1;`,
    );

    await queryRunner.query(
      `DELETE FROM public.${DB_TABLES.DOCUMENT_TYPE}  WHERE code = 'PDF' AND "languageId" = 1;`,
    );
  }
}
