import { MigrationInterface, QueryRunner } from 'typeorm';
import { DB_TABLES } from '../src/config/db-tables';

export class AddStripeSubscriptionProductIdToOrganization1767200000000
  implements MigrationInterface
{
  name = 'AddStripeSubscriptionProductIdToOrganization1767200000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add stripeSubscriptionProductId column to organization table
    await queryRunner.query(`
      ALTER TABLE "${DB_TABLES.ORGANIZATION}"
      ADD COLUMN "stripeSubscriptionProductId" CHARACTER VARYING(255) NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Remove stripeSubscriptionProductId column
    await queryRunner.query(`
      ALTER TABLE "${DB_TABLES.ORGANIZATION}"
      DROP COLUMN "stripeSubscriptionProductId"
    `);
  }
}
