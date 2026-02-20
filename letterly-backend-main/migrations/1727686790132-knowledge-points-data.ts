import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

const knowledgePointsData = {
  'Acquisition of Vocabulary': [
    'Multiple-Meaning Words',
    'Use of Reference Materials',
    'Synonyms & Antonyms',
    'Discipline-Specific Vocab (Science, History, Politics, etc.)',
    'Consistency in Tone',
  ],
  'Style & Technique': [
    'Conditional & Subjunctive Mood',
    'Organization of Ideas',
    'Pacing',
    'Sensory Language & Details',
    'Syntax (Order of Words)',
    'Obectivity & Formality',
    'Wordiness & Redundancy',
    'Active vs. Passive Voice',
    'Consistency in Tone',
    'Transitions & Flow',
    'Diction (Choice of Words)',
  ],
  'Critical Reading Skills': [
    'Context Clues',
    'Drawing Inferences',
    'Determining Meaning of Unknown & Multiple-Meaning Words',
    'Dramatic Irony',
    'Trace Argument & Reasoning',
    'Text Structures (sequence, cause & effect, compare & contrast)',
    'Understanding Text Features (charts, maps, photos, graphs)',
    'Conflicting Viewpoints',
    'Compare & Contrast Across Genres',
    'Understanding Primary & Secondary Sources',
    'Character Development',
    'Main/Central Idea',
    'Theme, Including Deeper Meaning',
    'Impact of Particular Element(s) on Textual Development',
    'Figurative & Connotative Meanings',
    'Impact of Rhyme & Repetition',
    'Understanding of Reading',
    'Tone & Allusions',
    'Understanding Periodicals & Non-Fiction',
    "Identifying Author's Point of View",
    "Identifying Author's Purpose",
    'Domain-specific Vocabulary',
    'Understanding Scientific & Technical Text',
  ],
  'Grammar & Spelling': [
    'Spelling',
    'Pronoun-antecdent agreement',
    'Subject-verb agreement',
    'Capitalization',
    'Vague pronouns',
    'Misplaced and/or dangling modifiers',
    'Sentence fragments',
    'Pronoun shifts (in number and person)',
    'Punctuation',
    'Verb Tense',
  ],
  'Creative Writing': [
    'Description & Reflection',
    'Avoidance of Cliches & Tropes',
    'Climax',
    'Resolution',
    'Falling Action',
    'Rising Action',
    'Consider Audience',
    'Plot Structure',
    'Exposition',
    'Dialogue',
    'Use of Details & Imagery',
    'Character Development',
  ],
  'Expository Writing': [
    'Conditional & Subjunctive Mood',
    'Sensory Language & Details',
  ],
};

export class KnowledgePointsData1727686790132 implements MigrationInterface {
  name = 'KnowledgePointsData1727686790132';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await Promise.all(
      Object.entries(knowledgePointsData).map(
        async ([classificationName, knowledgePointsNames]) => {
          const formattedClassificationName = classificationName
            .replace(/&/g, 'AND') // Replace & with 'AND'
            .replace(/[^A-Za-z0-9 ]/g, '') // Remove all non-alphanumeric characters except spaces
            .replace(/ /g, '_') // Replace spaces with underscores
            .toUpperCase();

          const classificationInsertResult = await queryRunner.query(
            `INSERT INTO PUBLIC.${DB_TABLES.KNOWLEDGE_POINT_CLASSIFICATION} ("code", "knowledgePointClassificationName", "languageId") VALUES ($1, $2, $3) RETURNING id;`,
            [formattedClassificationName, classificationName, 1],
          );

          const classificationId = classificationInsertResult[0].id;

          await Promise.all(
            knowledgePointsNames.map(async (knowledgePointName) => {
              const formattedKnowledgePointName = knowledgePointName
                .replace(/&/g, 'AND')
                .replace(/[^A-Za-z0-9 ]/g, '')
                .replace(/ /g, '_')
                .toUpperCase();

              await queryRunner.query(
                `INSERT INTO PUBLIC.${DB_TABLES.KNOWLEDGE_POINT} ("code", "knowledgePointName", "languageId", "knowledgePointClassificationId") VALUES ($1, $2, $3, $4)`,
                [
                  formattedKnowledgePointName,
                  knowledgePointName,
                  1,
                  classificationId,
                ],
              );
            }),
          );
        },
      ),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await Promise.all(
      Object.entries(knowledgePointsData).map(
        async ([classificationName, knowledgePointsNames]) => {
          const formattedClassificationName = classificationName
            .replace(/&/g, 'AND') // Replace & with 'AND'
            .replace(/[^A-Za-z0-9 ]/g, '') // Remove all non-alphanumeric characters except spaces
            .replace(/ /g, '_') // Replace spaces with underscores
            .toUpperCase();

          await queryRunner.query(`
          DELETE FROM PUBLIC.${DB_TABLES.KNOWLEDGE_POINT} WHERE "knowledgePointClassificationId" IN (
            SELECT id FROM PUBLIC.${DB_TABLES.KNOWLEDGE_POINT_CLASSIFICATION} WHERE "code" = '${formattedClassificationName}'
          );
          `);

          await queryRunner.query(`
          DELETE FROM PUBLIC.${DB_TABLES.KNOWLEDGE_POINT_CLASSIFICATION} WHERE "code" = '${formattedClassificationName}';
          `);
        },
      ),
    );
  }
}
