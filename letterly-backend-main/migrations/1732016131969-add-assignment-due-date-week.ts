import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddAssignmentDueDateWeek1732016131969
  implements MigrationInterface
{
  name = 'AddAssignmentDueDateWeek1732016131969';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD COLUMN IF NOT EXISTS "dueDateWeek" integer;

-- Create a function that will be called by the trigger
CREATE OR REPLACE FUNCTION update_assignment_due_date_week()
RETURNS TRIGGER AS $$
BEGIN
    NEW."dueDateWeek" = CASE 
        WHEN NEW."dueDate" IS NOT NULL THEN 
            EXTRACT(WEEK FROM NEW."dueDate")
        ELSE NULL
    END;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create the trigger
CREATE TRIGGER assignment_due_date_week_trigger
    BEFORE INSERT OR UPDATE OF "dueDate"
    ON "assignment"
    FOR EACH ROW
    EXECUTE FUNCTION update_assignment_due_date_week();`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP COLUMN "dueDateWeek"`,
    );
  }
}
