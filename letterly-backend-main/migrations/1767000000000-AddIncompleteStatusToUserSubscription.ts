import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddIncompleteStatusToUserSubscription1767000000000
  implements MigrationInterface
{
  name = 'AddIncompleteStatusToUserSubscription1767000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    console.log('Adding incomplete and incomplete_expired status to user_subscription table...');
    
    // Drop the existing constraints (both uppercase and lowercase versions)
    // The lowercase version may exist due to case-sensitivity issues or manual creation
    await queryRunner.query(`
      ALTER TABLE "${DB_TABLES.USER_SUBSCRIPTION}" 
      DROP CONSTRAINT IF EXISTS "CHK_subscription_status"
    `);
    
    await queryRunner.query(`
      ALTER TABLE "${DB_TABLES.USER_SUBSCRIPTION}" 
      DROP CONSTRAINT IF EXISTS "chk_subscription_status"
    `);

    // Add the updated constraint with 'incomplete' and 'incomplete_expired' status
    await queryRunner.query(`
      ALTER TABLE "${DB_TABLES.USER_SUBSCRIPTION}" 
      ADD CONSTRAINT "CHK_subscription_status" 
      CHECK (
        "status"::text = ANY (
          ARRAY[
            'active'::character varying::text,
            'cancelled'::character varying::text,
            'expired'::character varying::text,
            'past_due'::character varying::text,
            'trialing'::character varying::text,
            'incomplete'::character varying::text,
            'incomplete_expired'::character varying::text
          ]
        )
      )
    `);
    
    console.log('Successfully added incomplete and incomplete_expired status to user_subscription table.');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    console.log('Removing incomplete and incomplete_expired status from user_subscription table...');
    
    // Drop the updated constraints (both uppercase and lowercase versions)
    await queryRunner.query(`
      ALTER TABLE "${DB_TABLES.USER_SUBSCRIPTION}" 
      DROP CONSTRAINT IF EXISTS "CHK_subscription_status"
    `);
    
    await queryRunner.query(`
      ALTER TABLE "${DB_TABLES.USER_SUBSCRIPTION}" 
      DROP CONSTRAINT IF EXISTS "chk_subscription_status"
    `);

    // Restore the constraint without 'incomplete' and 'incomplete_expired'
    await queryRunner.query(`
      ALTER TABLE "${DB_TABLES.USER_SUBSCRIPTION}" 
      ADD CONSTRAINT "CHK_subscription_status" 
      CHECK (
        "status"::text = ANY (
          ARRAY[
            'active'::character varying::text,
            'cancelled'::character varying::text,
            'expired'::character varying::text,
            'past_due'::character varying::text,
            'trialing'::character varying::text
          ]
        )
      )
    `);
    
    console.log('Successfully removed incomplete and incomplete_expired status from user_subscription table.');
  }
}

