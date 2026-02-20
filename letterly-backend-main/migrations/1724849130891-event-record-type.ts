import { MigrationInterface, QueryRunner } from 'typeorm';
import { EVENT_RECORD_TYPE } from '../src/events/constants/event-action-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class EventRecordType1724849130891 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.startTransaction();

    try {
      for (const [key, value] of Object.entries(EVENT_RECORD_TYPE)) {
        for (const actionValue of value.ACTION_TYPES) {
          const actionTypeId = await queryRunner.query(`
            SELECT id
            FROM public.${DB_TABLES.EVENT_ACTION_TYPE}
            WHERE action = '${actionValue}'
            LIMIT 1
          `);

          if (actionTypeId.length > 0) {
            await queryRunner.query(`
              INSERT INTO public.${DB_TABLES.EVENT_RECORD_TYPE} (code, "tableType", "eventActionTypeId")
              VALUES ('${key}_${actionValue}', '${value.TABLE_TYPE}', ${actionTypeId[0].id});
            `);
          } else {
            console.warn(`No valid action type ID found for ${key}, ${actionValue}`);
          }
        }
      }

      await queryRunner.commitTransaction();
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
