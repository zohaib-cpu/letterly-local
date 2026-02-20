import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddDocumentShareTargetsTagValues1733150164806
  implements MigrationInterface
{
  name = 'AddDocumentShareTargetsTagValues1733150164806';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.DOCUMENT_SHARE_TARGET}" ("id", "code", "targetName", "languageId", "organizationId") 
            VALUES
            (1, 'EMAIL', 'Email', 1, 1),
            (2, 'FACEBOOK', 'Facebook', 1, 1),
            (3, 'X', 'X', 1, 1),
            (4, 'TELEGRAM', 'Telegram', 1, 1), 
            (5, 'LINKEDIN', 'LinkedIn', 1, 1),
            (6, 'WHATSAPP', 'WhatsApp', 1, 1),
            (7, 'REDDIT', 'Reddit', 1, 1)
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED."code",
                "targetName" = EXCLUDED."targetName",
                "languageId" = EXCLUDED."languageId",
                "organizationId" = EXCLUDED."organizationId"
        `);

    await queryRunner.query(`
            INSERT INTO "${DB_TABLES.DOCUMENT_TAG_VALUE}" ("id", "code", "documentTagValue", "languageId", "documentTagTypeId") 
            VALUES
            -- Overall Section values
            (1, 'CURRENT_EVENTS', 'Current Events', 1, 1),
            (2, 'SCIENCE_AND_TECHNOLOGY', 'Science & Technology', 1, 1),
            (3, 'SPORTS', 'Sports', 1, 1),
            (4, 'ARTS_AND_CULTURE', 'Arts & Culture', 1, 1),
            (5, 'OPINION', 'Opinion', 1, 1),
            (6, 'CREATIVE_WORKING', 'Creative Working', 1, 1),
            (7, 'EVENT', 'Event', 1, 1),

            -- Sub Section - Current Events
            (8, 'CURRENT_EVENTS_NEWS', 'Current Events-News', 1, 2),
            (9, 'CURRENT_EVENTS_US', 'Current Events-U.S', 1, 2),
            (10, 'CURRENT_EVENTS_WORLD', 'Current Events-World', 1, 2),

            -- Sub Section - Science & Technology  
            (11, 'SCIENCE_AND_TECHNOLOGY_ARTICLES', 'Science & Technology-Articles', 1, 2),
            (12, 'SCIENCE_AND_TECHNOLOGY_SCIENCE', 'Science & Technology-Science', 1, 2),
            (13, 'SCIENCE_AND_TECHNOLOGY_TECHNOLOGY', 'Science & Technology-Technology', 1, 2),

            -- Sub Section - Arts & Culture
            (14, 'ARTS_AND_CULTURE_ARTICLES', 'Arts & Culture-Articles', 1, 2),
            (15, 'ARTS_AND_CULTURE_TV_MOVIE_REVIEWS', 'Arts & Culture-TV & Movie Reviews', 1, 2),

            -- Sub Section - Opinion
            (16, 'OPINION_OP_EDS', 'Opinion-Op-Eds', 1, 2),
            (17, 'OPINION_EDITORIALS', 'Opinion-Editorials', 1, 2),
            (18, 'OPINION_LETTERS_FROM_US', 'Opinion-Letters-from-Us', 1, 2),

            -- Sub Section - Creative Working
            (19, 'CREATIVE_WORKING_CREATIVE_WORKING', 'Creative Working-Creative Working', 1, 2),
            (20, 'CREATIVE_WORKING_POEMS', 'Creative Working-Poems', 1, 2),
            (21, 'CREATIVE_WORKING_WINNERS', 'Creative Working-Winners', 1, 2),
            (22, 'CREATIVE_WORKING_STORIES', 'Creative Working-Stories', 1, 2)
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED."code",
                "documentTagValue" = EXCLUDED."documentTagValue",
                "languageId" = EXCLUDED."languageId",
                "documentTagTypeId" = EXCLUDED."documentTagTypeId"
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
