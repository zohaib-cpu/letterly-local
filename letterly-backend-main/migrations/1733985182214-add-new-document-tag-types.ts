import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddNewDocumentTagTypes1733985182214 implements MigrationInterface {
  name = 'AddNewDocumentTagTypes1733985182214';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        INSERT INTO "${DB_TABLES.DOCUMENT_TAG_TYPE_SCOPE}" ("id", "code", "documentTagTypeScope") 
        VALUES
        (3, 'LOAD_TIME', 'Load Time')
        ON CONFLICT ("id") DO UPDATE
        SET "code" = EXCLUDED."code", "documentTagTypeScope" = EXCLUDED."documentTagTypeScope"
    `);

    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.DOCUMENT_TAG_TYPE}" ("id", "code", "documentTagName", "languageId", "documentTagTypeScopeId", "attributeDataTypeId", "arrayValue")
            VALUES 
            (33, 'READING_CORNER', 'Reading Corner', 1, 2, 4, false),
            (34, 'ARCHIVED_CATEGORY', 'Archived Category', 1, 3, 3, false)
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED."code", 
                "documentTagName" = EXCLUDED."documentTagName",
                "languageId" = EXCLUDED."languageId",
                "documentTagTypeScopeId" = EXCLUDED."documentTagTypeScopeId",
                "attributeDataTypeId" = EXCLUDED."attributeDataTypeId",
                "arrayValue" = EXCLUDED."arrayValue"
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
