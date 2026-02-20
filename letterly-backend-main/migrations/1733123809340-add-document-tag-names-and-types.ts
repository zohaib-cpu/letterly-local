import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddDocumentTagNamesAndTypes1733123809340
  implements MigrationInterface
{
  name = 'AddDocumentTagNamesAndTypes1733123809340';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.DOCUMENT_TAG_TYPE_SCOPE}" ("id", "code", "documentTagTypeScope") 
            VALUES
            (1, 'ASSIGNMENT_TIME', 'Assignment Time'),
            (2, 'PUBLICATION_TIME', 'Publication Time')
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED."code", "documentTagTypeScope" = EXCLUDED."documentTagTypeScope"
        `);

    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.DOCUMENT_TAG_TYPE}" ("id", "code", "documentTagName", "languageId", "documentTagTypeScopeId", "attributeDataTypeId", "arrayValue")
            VALUES 
            (1, 'OVERALL_SECTION', 'Overall Section', 1, 1, 3, true),
            (2, 'SUB_SECTION', 'Sub Section', 1, 1, 3, true), 
            (3, 'CLASS', 'Class', 1, 1, 3, false),
            (4, 'LESSON', 'Lesson', 1, 1, 3, false),
            (5, 'TITLE', 'Title', 1, 1, 3, false),
            (6, 'COACH_ID', 'Coach Id', 1, 1, 1, false),
            (7, 'COACH_NAME', 'Coach Name', 1, 1, 3, false),
            (8, 'ASSIGNMENT_ID', 'Assignment Id', 1, 1, 1, false),
            (9, 'BOOK', 'Book', 1, 1, 3, false),
            (10, 'BOOK_IMAGE', 'Book Image', 1, 1, 3, false),
            (11, 'ORGANIZATION_NAME', 'Organization Name', 1, 1, 3, false),
            (12, 'ORGANIZATION_ID', 'Organization Id', 1, 1, 1, false),
            (13, 'LANDING_PAGE', 'Landing Page', 1, 1, 4, false),
            (14, 'AUTHOR', 'Author', 1, 2, 3, true),
            (15, 'AUTHOR_ID', 'Author Id', 1, 2, 1, true),
            (16, 'COMPETITION', 'Competition', 1, 2, 3, false),
            (17, 'READING_CORNER_ELEMENTARY', 'Reading Corner-Elementary', 1, 2, 4, false),
            (18, 'READING_CORNER_MIDDLE_SCHOOL', 'Reading Corner-Middle School', 1, 2, 4, false),
            (19, 'READING_CORNER_HIGH_SCHOOL', 'Reading Corner-High School', 1, 2, 4, false),
            (20, 'READING_CORNER_ANTHOLOGIES', 'Reading Corner-Anthologies', 1, 2, 4, false),
            (21, 'FEATURED', 'Featured', 1, 2, 4, false),
            (22, 'EDITORS_PICK', 'Editors Pick', 1, 2, 4, false),
            (23, 'WINNER', 'Winner', 1, 2, 4, false),
            (24, 'IMAGE', 'Image', 1, 2, 3, false),
            (25, 'SUBMISSION_ID', 'Submission Id', 1, 2, 1, false),
            (26, 'ARTICLE_ID', 'Article Id', 1, 2, 1, false),
            (27, 'ARTICLE_TITLE', 'Article Title', 1, 2, 3, false),
            (28, 'PUBLISH_DATETIME', 'Publish DateTime', 1, 2, 3, false),
            (29, 'WORDPRESS_PUBLICATION_TIME', 'WordPress Publication Time', 1, 2, 3, false),
            (30, 'UPDATE_TIME', 'Update Time', 1, 2, 3, false),
            (31, 'UPDATE_DATETIME', 'Update DateTime', 1, 2, 3, false),
            (32, 'PUBLICATION_URL', 'Publication URL', 1, 2, 3, false)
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
