import { MigrationInterface, QueryRunner } from 'typeorm';

export class ResetSequence1725638468347 implements MigrationInterface {
  name = 'ResetSequence1725638468347';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
DO $$ 
    DECLARE 
        seq_name text;
        table_name text;
        column_name text;
        max_id bigint;
    BEGIN
    -- Loop through all sequences and tables
    FOR seq_name, table_name, column_name IN
        SELECT 
            pgc.relname AS sequence_name, 
            tab.relname AS table_name, 
            attr.attname AS column_name
        FROM pg_class AS pgc
        JOIN pg_depend AS dep ON dep.objid = pgc.oid
        JOIN pg_class AS tab ON dep.refobjid = tab.oid
        JOIN pg_attribute AS attr ON attr.attnum = dep.refobjsubid
            AND attr.attrelid = tab.oid
        WHERE pgc.relkind = 'S' -- sequence kind
    LOOP
        -- Get the maximum value of the id column
        EXECUTE format('SELECT MAX(%I) FROM %I', column_name, table_name) INTO max_id;
        
        IF max_id IS NOT NULL THEN
            -- Set the next value of the sequence
            EXECUTE format('SELECT setval(%L, %L)', seq_name, max_id + 1);
        END IF;
    END LOOP;
END $$;
`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
