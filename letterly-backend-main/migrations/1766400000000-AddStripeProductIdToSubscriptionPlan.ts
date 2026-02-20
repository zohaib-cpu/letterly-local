import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddStripeProductIdToSubscriptionPlan1766400000000
  implements MigrationInterface
{
  name = 'AddStripeProductIdToSubscriptionPlan1766400000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add stripeProductId column to subscription_plan table
    await queryRunner.query(`
      ALTER TABLE "${DB_TABLES.SUBSCRIPTION_PLAN}"
      ADD COLUMN "stripeProductId" CHARACTER VARYING(255) NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove stripeProductId column
    await queryRunner.query(`
      ALTER TABLE "${DB_TABLES.SUBSCRIPTION_PLAN}"
      DROP COLUMN "stripeProductId"
    `);
  }
}

