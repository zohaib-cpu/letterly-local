import { MigrationInterface, QueryRunner } from "typeorm";
import { DB_TABLES } from '../src/config/db-tables';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../src/assignments/constants/assignment-overall-status-type.constant';

export class AssignmentOverallStatusCompleted1730359514475 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            INSERT INTO ${DB_TABLES.ASSIGNMENT_OVERALL_STATUS_TYPE} 
            ("id", "languageId", "assignmentOverallStatus", "textColor", "boxColor", "displayText", "order")
            VALUES
            (${ASSIGNMENT_OVERALL_STATUS_TYPE.COMPLETED}, 1, 'COMPLETED', '#2E7D32', '#E8F5E9', 'Completed', 102);
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {}

}
