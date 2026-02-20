import { MigrationInterface, QueryRunner } from 'typeorm';
import { EVENT_ACTION_TYPE } from '../src/events/constants/event-action-type.constant';
import { DB_TABLES } from '../src/config/db-tables';

export class EventActionType1724849130800 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Clean up existing records in the EVENT_ACTION_TYPE table
    await queryRunner.query(
      `TRUNCATE TABLE public.${DB_TABLES.EVENT_ACTION_TYPE} RESTART IDENTITY CASCADE;`,
    );

    Object.keys(EVENT_ACTION_TYPE).forEach(async (key, index) => {
      await queryRunner.query(
        `INSERT INTO public.${DB_TABLES.EVENT_ACTION_TYPE} (id, code, "action", "languageId") VALUES (${index}, '${key}', '${EVENT_ACTION_TYPE[key]}', 1);`,
      );
    });
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
