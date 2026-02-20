import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class CreateSubmissionEventTrigger1724841585864
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE OR REPLACE FUNCTION create_submission_assignment_event()
      RETURNS TRIGGER AS $$
      DECLARE
          event_record_type_id BIGINT;
          table_type TEXT;
          organization_id BIGINT;
      BEGIN
          -- Determine the table type based on the trigger's table
          table_type := TG_TABLE_NAME;

          -- Get the organizationId based on the table type
          IF table_type = '${DB_TABLES.SUBMISSION}' THEN
              organization_id := NEW."organizationId";
          ELSIF table_type = '${DB_TABLES.ASSIGNMENT}' THEN
              SELECT ct."organizationId" INTO organization_id
              FROM ${DB_TABLES.CLASS_TOPIC} ct
              WHERE ct.id = NEW."classTopicId";
          END IF;

          -- Determine the event record type based on the operation
          SELECT id INTO event_record_type_id
          FROM ${DB_TABLES.EVENT_RECORD_TYPE}
          WHERE "tableType" = table_type AND
                "eventActionTypeId" = (
                    SELECT id FROM ${DB_TABLES.EVENT_ACTION_TYPE}
                    WHERE action = CASE
                        WHEN TG_OP = 'INSERT' THEN 'NEW_RECORD'
                        WHEN TG_OP = 'UPDATE' THEN 'UPDATE_RECORD'
                    END
                );

          -- Insert the event with relatedRecordId
          INSERT INTO event ("organizationId", "createdAt", "eventRecordTypeId", processed, "relatedRecordId")
          VALUES (organization_id, CURRENT_TIMESTAMP, event_record_type_id, FALSE, NEW.id);

          RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;

        -- Create trigger for submission table
      CREATE TRIGGER submission_event_trigger
      AFTER INSERT OR UPDATE ON ${DB_TABLES.SUBMISSION}
      FOR EACH ROW
      EXECUTE FUNCTION create_submission_assignment_event();

      -- Create trigger for assignment table
      CREATE TRIGGER assignment_event_trigger
      AFTER INSERT OR UPDATE ON ${DB_TABLES.ASSIGNMENT}
      FOR EACH ROW
      EXECUTE FUNCTION create_submission_assignment_event();
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TRIGGER IF EXISTS submission_event_trigger ON ${DB_TABLES.SUBMISSION};
      DROP TRIGGER IF EXISTS assignment_event_trigger ON ${DB_TABLES.ASSIGNMENT};
      DROP FUNCTION IF EXISTS create_submission_assignment_event();
    `);
  }
}
