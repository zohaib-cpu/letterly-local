import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class RemoveDuplicateLowercaseConstraint1767100000000
  implements MigrationInterface
{
  name = 'RemoveDuplicateLowercaseConstraint1767100000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    console.log('Removing duplicate lowercase constraint chk_subscription_status...');
    
    // Drop the lowercase constraint if it exists
    // This constraint may have been created manually or due to case-sensitivity issues
    // We only want to keep the uppercase CHK_subscription_status constraint
    await queryRunner.query(`
      ALTER TABLE "${DB_TABLES.USER_SUBSCRIPTION}" 
      DROP CONSTRAINT IF EXISTS "chk_subscription_status"
    `);
    
    console.log('Successfully removed duplicate lowercase constraint chk_subscription_status.');
    console.log('Only the uppercase CHK_subscription_status constraint remains.');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    console.log('Restoring lowercase constraint chk_subscription_status...');
    
    // Note: We don't restore the lowercase constraint in rollback
    // because it was a duplicate and shouldn't exist
    // The uppercase CHK_subscription_status constraint is the correct one
    console.log('Skipping restoration - lowercase constraint was a duplicate and should not be restored.');
  }
}

