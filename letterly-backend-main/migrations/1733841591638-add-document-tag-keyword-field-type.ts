import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';
export class AddDocumentTagKeywordFieldType1733841591638
  implements MigrationInterface
{
  name = 'AddDocumentTagKeywordFieldType1733841591638';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "document_tag_keyword_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "keywordType" character varying(255) NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, CONSTRAINT "PK_eefcebf8f6f177f0bfc3e927632" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_tag_keyword_type_UNIQUE" ON "document_tag_keyword_type" ("code", "keywordType") `,
    );
    await queryRunner.query(
      `CREATE TABLE "document_tag_field_type" ("id" BIGSERIAL NOT NULL, "code" character varying(255) NOT NULL, "fieldType" character varying(255) NOT NULL, "description" character varying(255), "defaultValue" character varying(255), "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, CONSTRAINT "PK_3cbadacb28378cc8bb15e01801d" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "doc_tag_field_type_UNIQUE" ON "document_tag_field_type" ("code", "fieldType") `,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" ADD "isRequired" boolean NOT NULL DEFAULT false`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" ADD "keywordValueId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" ADD "fieldTypeId" bigint`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" ADD CONSTRAINT "FK_55e33ff654429d5dd14768d3673" FOREIGN KEY ("keywordValueId") REFERENCES "document_tag_keyword_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" ADD CONSTRAINT "FK_11857f7c7114b0e2f33e099f977" FOREIGN KEY ("fieldTypeId") REFERENCES "document_tag_field_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );

    await queryRunner.query(`
        INSERT INTO "${DB_TABLES.DOCUMENT_TAG_KEYWORD_TYPE}" ("id", "code", "keywordType") 
        VALUES
        (1, 'USER_ID', 'User Id'),
        (2, 'COACH_ID', 'Coach Id'), 
        (3, 'COACH_NAME', 'Coach Name'),
        (4, 'CLASS_ID', 'Class Id'),
        (5, 'CLASS_NAME', 'Class Name'),
        (6, 'LESSON_ID', 'Lesson Id'),
        (7, 'LESSON_NAME', 'Lesson Name'),
        (8, 'ASSIGNMENT_ID', 'Assignment Id'),
        (9, 'ASSIGNMENT_TITLE', 'Assignment Title'),
        (10, 'ORGANIZATION_ID', 'Organization Id'),
        (11, 'ORGANIZATION_NAME', 'Organization Name'),
        (12, 'AUTHOR_ID', 'Author Id'),
        (13, 'AUTHOR_NAME', 'Author Name'),
        (14, 'SUBMISSION_ID', 'Submission Id'),
        (15, 'DOCUMENT_ID', 'Document Id'),
        (16, 'SUBMISSION_TITLE', 'Submission Title'),
        (17, 'PUBLISH_DATETIME', 'Publish Datetime'),
        (18, 'JOURNAL_PUBLICATION_TIME', 'Journal Publication Time'),
        (19, 'WORDPRESS_LAST_UPDATE', 'WordPress Last Update'),
        (20, 'LAST_UPDATE_DATETIME', 'Last Update Datetime')
        ON CONFLICT ("id") DO UPDATE
        SET "code" = EXCLUDED."code", "keywordType" = EXCLUDED."keywordType"
    `);

    await queryRunner.query(`
        INSERT INTO "${DB_TABLES.DOCUMENT_TAG_FIELD_TYPE}" ("id", "code", "fieldType", "description", "defaultValue") 
        VALUES
        (1, 'INPUT', 'Input Text', '', ''),
        (2, 'SELECT', 'Select', '', ''),
        (3, 'SWITCH', 'Switch', '', 'false'),
        (4, 'INPUT_NUMBER', 'Input Number', '', '0'),
        (5, 'FILE', 'File Upload', '', ''),
        (6, 'IMAGE', 'Image Upload', '', '')
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" DROP CONSTRAINT "FK_11857f7c7114b0e2f33e099f977"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" DROP CONSTRAINT "FK_55e33ff654429d5dd14768d3673"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" DROP COLUMN "fieldTypeId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" DROP COLUMN "keywordValueId"`,
    );
    await queryRunner.query(
      `ALTER TABLE "document_tag_type" DROP COLUMN "isRequired"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."doc_tag_keyword_type_UNIQUE"`,
    );
    await queryRunner.query(`DROP TABLE "document_tag_keyword_type"`);
  }
}
