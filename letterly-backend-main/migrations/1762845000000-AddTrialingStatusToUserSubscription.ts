import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddTrialingStatusToUserSubscription1762845000000
  implements MigrationInterface
{
  name = 'AddTrialingStatusToUserSubscription1762845000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Drop the existing constraint
    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      DROP CONSTRAINT IF EXISTS "CHK_subscription_status"
    `);

    // Add the updated constraint with 'trialing' status
    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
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
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop the updated constraint
    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      DROP CONSTRAINT IF EXISTS "CHK_subscription_status"
    `);

    // Restore the original constraint without 'trialing'
    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      ADD CONSTRAINT "CHK_subscription_status" 
      CHECK (
        "status"::text = ANY (
          ARRAY[
            'active'::character varying::text,
            'cancelled'::character varying::text,
            'expired'::character varying::text,
            'past_due'::character varying::text
          ]
        )
      )
    `);
  }
}

