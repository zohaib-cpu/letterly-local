import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class NewDocumentTag1736848836221 implements MigrationInterface {
  name = 'NewDocumentTag1736848836221';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.DOCUMENT_TAG_TYPE}" ("id", "code", "documentTagName", "languageId", "documentTagTypeScopeId", "attributeDataTypeId", "arrayValue")
            VALUES 
            (36, 'SCHOOL_LEVEL', 'School Level', 1, 2, 3, false)
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED."code", 
                "documentTagName" = EXCLUDED."documentTagName",
                "languageId" = EXCLUDED."languageId",
                "documentTagTypeScopeId" = EXCLUDED."documentTagTypeScopeId",
                "attributeDataTypeId" = EXCLUDED."attributeDataTypeId",
                "arrayValue" = EXCLUDED."arrayValue"
        `);

    await queryRunner.query(`
        INSERT INTO "${DB_TABLES.DOCUMENT_TAG_VALUE}" ("id", "code", "documentTagValue", "languageId", "documentTagTypeId") 
        VALUES
        -- Sub Sections
        (23, 'ARTS_AND_CULTURE_HISTORY', 'Arts & Culture-History', 1, 2),
        (24, 'ARTS_AND_CULTURE_MUSIC', 'Arts & Culture-Music', 1, 2),
        (25, 'CREATIVE_WRITING_CREATIVE_NONFICTION', 'Creative Writing-Creative Nonfiction', 1, 2),
        (26, 'CREATIVE_WRITING_PROMPTS', 'Creative Writing-Prompts', 1, 2),
        (27, 'SCIENCE_AND_TECHNOLOGY_ANTHROPOLOGY', 'Science & Technology-Anthropology', 1, 2),
        (28, 'SCIENCE_AND_TECHNOLOGY_ARCHAEOLOGY', 'Science & Technology-Archaeology', 1, 2),
        (29, 'SCIENCE_AND_TECHNOLOGY_ASTRONOMY', 'Science & Technology-Astronomy', 1, 2),
        (30, 'SCIENCE_AND_TECHNOLOGY_BIOLOGY', 'Science & Technology-Biology', 1, 2),
        (31, 'SCIENCE_AND_TECHNOLOGY_EARTH_SCIENCE', 'Science & Technology-Earth Science', 1, 2),
        (32, 'SCIENCE_AND_TECHNOLOGY_MEDICINE', 'Science & Technology-Medicine', 1, 2),
        (33, 'SPORTS_BASKETBALL', 'Sports-Basketball', 1, 2),
        (34, 'SPORTS_SOCCER', 'Sports-Soccer', 1, 2),
        (35, 'SPORTS_FOOTBALL', 'Sports-Football', 1, 2),
        (36, 'SPORTS_HOCKEY', 'Sports-Hockey', 1, 2),
        (37, 'SPORTS_TENNIS', 'Sports-Tennis', 1, 2),
        (38, 'SPORTS_BASEBALL', 'Sports-Baseball', 1, 2),
        (39, 'SPORTS_OLYMPICS', 'Sports-Olympics', 1, 2),
        (40, 'SPORTS_OTHER', 'Sports-Other Sports', 1, 2)
        ON CONFLICT ("id") DO UPDATE
        SET "code" = EXCLUDED."code",
            "documentTagValue" = EXCLUDED."documentTagValue",
            "languageId" = EXCLUDED."languageId",
            "documentTagTypeId" = EXCLUDED."documentTagTypeId"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
