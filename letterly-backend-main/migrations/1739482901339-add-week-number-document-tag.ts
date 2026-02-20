import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddWeekNumberDocumentTag1739482901339
  implements MigrationInterface
{
  name = 'AddWeekNumberDocumentTag1739482901339';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        INSERT INTO "${DB_TABLES.DOCUMENT_TAG_KEYWORD_TYPE}" ("id", "code", "keywordType") 
        VALUES
        (22, 'WEEK_NUMBER', 'Week Number')
        ON CONFLICT ("id") DO UPDATE
        SET "code" = EXCLUDED."code", "keywordType" = EXCLUDED."keywordType"
    `);

    await queryRunner.query(`
        INSERT INTO "${DB_TABLES.DOCUMENT_TAG_TYPE}" ("id", "code", "documentTagName", "languageId", "documentTagTypeScopeId", "attributeDataTypeId", "isRequired", "arrayValue", "keywordValueId", "fieldTypeId")
        VALUES 
        (37, 'WEEK_NUMBER', 'Week Number', 1, 2, 1, false, false, 22, 1)
        ON CONFLICT ("id") DO UPDATE
        SET "code" = EXCLUDED."code", 
            "documentTagName" = EXCLUDED."documentTagName",
            "languageId" = EXCLUDED."languageId",
            "documentTagTypeScopeId" = EXCLUDED."documentTagTypeScopeId",
            "attributeDataTypeId" = EXCLUDED."attributeDataTypeId",
            "isRequired" = EXCLUDED."isRequired",
            "arrayValue" = EXCLUDED."arrayValue",
            "keywordValueId" = EXCLUDED."keywordValueId",
            "fieldTypeId" = EXCLUDED."fieldTypeId"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
