import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class CorrectDocumentTagValues1733988386921
  implements MigrationInterface
{
  name = 'CorrectDocumentTagValues1733988386921';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "${DB_TABLES.DOCUMENT_TAG_VALUE}"
      SET "code" = CASE 
        WHEN "code" = 'CREATIVE_WORKING' THEN 'CREATIVE_WRITING'
        WHEN "code" = 'CREATIVE_WORKING_CREATIVE_WORKING' THEN 'CREATIVE_WRITING_CREATIVE_WRITING'
        WHEN "code" = 'CREATIVE_WORKING_POEMS' THEN 'CREATIVE_WRITING_POEMS'
        WHEN "code" = 'CREATIVE_WORKING_WINNERS' THEN 'CREATIVE_WRITING_WINNERS'
        WHEN "code" = 'CREATIVE_WORKING_STORIES' THEN 'CREATIVE_WRITING_STORIES'
        ELSE "code"
      END,
      "documentTagValue" = CASE
        WHEN "documentTagValue" = 'Creative Working' THEN 'Creative Writing'
        WHEN "documentTagValue" = 'Creative Working-Creative Working' THEN 'Creative Writing-Creative Writing'
        WHEN "documentTagValue" = 'Creative Working-Poems' THEN 'Creative Writing-Poems'
        WHEN "documentTagValue" = 'Creative Working-Winners' THEN 'Creative Writing-Winners'
        WHEN "documentTagValue" = 'Creative Working-Stories' THEN 'Creative Writing-Stories'
        ELSE "documentTagValue"
      END
      WHERE "code" LIKE 'CREATIVE_WORKING%';
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "${DB_TABLES.DOCUMENT_TAG_VALUE}"
      SET "code" = CASE
        WHEN "code" = 'CREATIVE_WRITING' THEN 'CREATIVE_WORKING'
        WHEN "code" = 'CREATIVE_WRITING_CREATIVE_WRITING' THEN 'CREATIVE_WORKING_CREATIVE_WORKING'
        WHEN "code" = 'CREATIVE_WRITING_POEMS' THEN 'CREATIVE_WORKING_POEMS'
        WHEN "code" = 'CREATIVE_WRITING_WINNERS' THEN 'CREATIVE_WORKING_WINNERS'
        WHEN "code" = 'CREATIVE_WRITING_STORIES' THEN 'CREATIVE_WORKING_STORIES'
        ELSE "code"
      END,
      "documentTagValue" = CASE
        WHEN "documentTagValue" = 'Creative Writing' THEN 'Creative Working'
        WHEN "documentTagValue" = 'Creative Writing-Creative Writing' THEN 'Creative Working-Creative Working'
        WHEN "documentTagValue" = 'Creative Writing-Poems' THEN 'Creative Working-Poems'
        WHEN "documentTagValue" = 'Creative Writing-Winners' THEN 'Creative Working-Winners'
        WHEN "documentTagValue" = 'Creative Writing-Stories' THEN 'Creative Working-Stories'
        ELSE "documentTagValue"
      END
      WHERE "code" LIKE 'CREATIVE_WRITING%';
    `);
  }
}
