import { MigrationInterface, QueryRunner } from 'typeorm';

export class GenerateUniqueId1721982830925 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
CREATE OR REPLACE FUNCTION generate_unique_id(
    table_name TEXT,
    column_name TEXT,
    min_value BIGINT DEFAULT 100000000000,
    max_value BIGINT DEFAULT 999999999999
) RETURNS BIGINT AS $$
DECLARE
    new_id BIGINT;
    sql_query TEXT;
    exists_check BOOLEAN;
BEGIN
    LOOP
        -- Generate a random number within the specified range
        new_id := floor(min_value + random() * (max_value - min_value + 1))::BIGINT;

        -- Construct dynamic SQL query to check if the ID already exists
        sql_query := format('SELECT EXISTS(SELECT 1 FROM %I WHERE %I = $1)', table_name, column_name);

        -- Execute the dynamic SQL query
        EXECUTE sql_query INTO exists_check USING new_id;

        -- If the ID is unique, return it
        IF NOT exists_check THEN
            RETURN new_id;
        END IF;
    END LOOP;
END;
$$ LANGUAGE plpgsql;
          `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
