import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class UpdateDocumentTagRelations1733995173218
  implements MigrationInterface
{
  name = 'UpdateDocumentTagRelations1733995173218';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
        INSERT INTO "${DB_TABLES.DOCUMENT_TAG_KEYWORD_TYPE}" ("id", "code", "keywordType") 
        VALUES
        (21, 'WORDPRESS_PUBLICATION_URL', 'WordPress Publication URL')
        ON CONFLICT ("id") DO UPDATE
        SET "code" = EXCLUDED."code", "keywordType" = EXCLUDED."keywordType"
    `);

    await queryRunner.query(`
        UPDATE "${DB_TABLES.DOCUMENT_TAG_TYPE}"
        SET "keywordValueId" = CASE "code"
            WHEN 'CLASS' THEN 5
            WHEN 'LESSON' THEN 7
            WHEN 'COACH_ID' THEN 2
            WHEN 'COACH_NAME' THEN 3
            WHEN 'ASSIGNMENT_ID' THEN 8
            WHEN 'TITLE' THEN 9
            WHEN 'ORGANIZATION_NAME' THEN 11
            WHEN 'ORGANIZATION_ID' THEN 10
            WHEN 'AUTHOR' THEN 13
            WHEN 'AUTHOR_ID' THEN 12
            WHEN 'SUBMISSION_ID' THEN 14
            WHEN 'ARTICLE_ID' THEN 15
            WHEN 'ARTICLE_TITLE' THEN 16
            WHEN 'PUBLISH_DATETIME' THEN 17
            WHEN 'WORDPRESS_PUBLICATION_TIME' THEN 18
            WHEN 'UPDATE_TIME' THEN 19
            WHEN 'UPDATE_DATETIME' THEN 20
            WHEN 'PUBLICATION_URL' THEN 21
            ELSE null
        END,
        "fieldTypeId" = CASE 
            WHEN "code" IN ('OVERALL_SECTION', 'SUB_SECTION') THEN 2
            WHEN "code" IN ('BOOK_IMAGE', 'IMAGE') THEN 6
            WHEN "code" IN ('LANDING_PAGE','READING_CORNER', 'READING_CORNER_ELEMENTARY', 'READING_CORNER_MIDDLE_SCHOOL', 
                           'READING_CORNER_HIGH_SCHOOL', 'READING_CORNER_ANTHOLOGIES', 'FEATURED', 
                           'EDITORS_PICK', 'WINNER') THEN 3
            ELSE 1
        END;
    `);

    await queryRunner.query(`
      INSERT INTO "${DB_TABLES.DOCUMENT_TAG_TYPE}" ("id", "code", "documentTagName", "languageId", "documentTagTypeScopeId", "attributeDataTypeId", "arrayValue", "isRequired", "fieldTypeId")
      VALUES 
      (35, 'BOOK_BIO', 'Book Bio', 1, 3, 3, false, false, 1)
      ON CONFLICT ("id") DO UPDATE
      SET "code" = EXCLUDED."code", 
          "documentTagName" = EXCLUDED."documentTagName",
          "languageId" = EXCLUDED."languageId",
          "documentTagTypeScopeId" = EXCLUDED."documentTagTypeScopeId",
          "attributeDataTypeId" = EXCLUDED."attributeDataTypeId",
          "arrayValue" = EXCLUDED."arrayValue",
          "isRequired" = EXCLUDED."isRequired",
          "fieldTypeId" = EXCLUDED."fieldTypeId"
  `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
