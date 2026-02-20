import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class CreateEmailStatuses1731320316871 implements MigrationInterface {
    name = 'CreateEmailStatuses1731320316871'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EMAIL_STATUS}" ("id", "code", "emailStatus", "textColor", "boxColor", "languageId")
            VALUES 
            (1, 'PENDING_REVIEW', 'Pending Review', '#000000', '#FFC107', 1),
            (2, 'FEEDBACK_AVAILABLE', 'Feedback Available', '#000000', '#007BFF', 1),
            (3, 'PUBLISHED', 'Published', '#000000', '#28A745', 1),
            (4, 'APPROVED_FOR_PUBLICATION', 'Approved for Publication', '#000000', '#007BFF', 1),
            (5, 'SUBMISSION_REMINDER', 'Submission Reminder', '#000000', '#DC3545', 1),
            (6, 'DEADLINE_APPROACHING', 'Deadline Approaching', '#000000', '#FFC107', 1),
            (7, 'SUNDAY_CHECK_IN', 'Sunday Check-In', '#000000', '#FFC107', 1),
            (8, 'WEDNESDAY_CHECK_IN', 'Wednesday Check-In', '#000000', '#FFC107', 1),
            (9, 'END_OF_WEEK_CHECK_IN', 'End of Week Check-In', '#000000', '#FFC107', 1)
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED.code, "emailStatus" = EXCLUDED."emailStatus", "textColor" = EXCLUDED."textColor", "boxColor" = EXCLUDED."boxColor", "languageId" = EXCLUDED."languageId"
          `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {}

}
