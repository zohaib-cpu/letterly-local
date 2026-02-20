import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class UpdateEventActionTypes1731441601946 implements MigrationInterface {
    name = 'UpdateEventActionTypes1731441601946'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EVENT_ACTION_TYPE}" ("id", "code", "action", "languageId")
            VALUES 
            (5, 'SUNDAY_CHECK_IN', 'SUNDAY_CHECK_IN', 1),
            (6, 'WEDNESDAY_CHECK_IN', 'WEDNESDAY_CHECK_IN', 1),
            (7, 'END_OF_WEEK_CHECK_IN', 'END_OF_WEEK_CHECK_IN', 1)  
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED.code, "action" = EXCLUDED."action", "languageId" = EXCLUDED."languageId"
          `);

        await queryRunner.query(`
            INSERT INTO "${DB_TABLES.EVENT_RECORD_TYPE}" ("id", "code", "tableType", "eventActionTypeId")
            VALUES 
            (9, 'USER_SUNDAY_CHECK_IN', 'user', 5),
            (10, 'USER_WEDNESDAY_CHECK_IN', 'user', 6),
            (11, 'USER_END_OF_WEEK_CHECK_IN', 'user', 7)
            ON CONFLICT ("id") DO UPDATE
            SET "code" = EXCLUDED.code, "tableType" = EXCLUDED."tableType", "eventActionTypeId" = EXCLUDED."eventActionTypeId"
          `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {}

}
