import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../src/assignments/constants/assignment-overall-status-type.constant';

export class AssignmentOverallStatusType1726079757072
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            INSERT INTO ${DB_TABLES.ASSIGNMENT_OVERALL_STATUS_TYPE} 
            ("id", "languageId", "assignmentOverallStatus", "textColor", "boxColor", "displayText", "order")
            VALUES
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_1}, 1, 'DRAFT 1', '#4A90E2', '#E6F2FF', 'Draft 1', 3),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_1}, 1, 'FEEDBACK 1', '#FF6B6B', '#FFE6E6', 'Feedback 1', 4),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_2}, 1, 'DRAFT 2', '#FFA726', '#FFF3E0', 'Draft 2', 5),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_2}, 1, 'FEEDBACK 2', '#66BB6A', '#E8F5E9', 'Feedback 2', 6),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_3}, 1, 'DRAFT 3', '#AB47BC', '#F3E5F5', 'Draft 3', 7),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_3}, 1, 'FEEDBACK 3', '#26C6DA', '#E0F7FA', 'Feedback 3', 8),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_4}, 1, 'DRAFT 4', '#FF7043', '#FBE9E7', 'Draft 4', 9),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_4}, 1, 'FEEDBACK 4', '#9CCC65', '#F1F8E9', 'Feedback 4', 10),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_5}, 1, 'DRAFT 5', '#EC407A', '#FCE4EC', 'Draft 5', 11),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_5}, 1, 'FEEDBACK 5', '#7E57C2', '#EDE7F6', 'Feedback 5', 12),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_6}, 1, 'DRAFT 6', '#FFD54F', '#FFFDE7', 'Draft 6', 13),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_6}, 1, 'FEEDBACK 6', '#5C6BC0', '#E8EAF6', 'Feedback 6', 14),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.DRAFT_7}, 1, 'DRAFT 7', '#8D6E63', '#EFEBE9', 'Draft 7', 15),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.FEEDBACK_7}, 1, 'FEEDBACK 7', '#42A5F5', '#E3F2FD', 'Feedback 7', 16),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.TO_BE_PUBLISHED}, 1, 'TO BE PUBLISHED', '#00897B', '#E0F2F1', 'To Be Published', 100),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.PUBLISHED}, 1, 'PUBLISHED', '#2E7D32', '#E8F5E9', 'Published', 101),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED}, 1, 'NOT STARTED', '#757575', '#F5F5F5', 'Not Started', 2),
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.PLAGIARIZED}, 1, 'PLAGIARIZED', '#D32F2F', '#FFEBEE', 'Plagiarized', 1);
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM assignment_overall_status_type WHERE language_id = 1`,
    );
  }
}
