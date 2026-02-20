import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSubscriptionTables1762762936097
  implements MigrationInterface
{
  name = 'CreateSubscriptionTables1762762936097';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create subscription_plan table
    await queryRunner.query(`
      CREATE TABLE "subscription_plan" (
        "id" BIGSERIAL NOT NULL,
        "programId" BIGINT NOT NULL,
        "stripePriceId" CHARACTER VARYING(255),
        "billingInterval" CHARACTER VARYING(20) NOT NULL,
        "priceUSD" NUMERIC(10,2) NOT NULL,
        "trialDays" INTEGER NOT NULL DEFAULT 7,
        "active" BOOLEAN NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        CONSTRAINT "PK_subscription_plan" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_billing_interval" CHECK ("billingInterval"::text = ANY (ARRAY['month'::character varying::text, 'year'::character varying::text]))
      )
    `);

    // Add foreign key constraint for subscription_plan.programId
    await queryRunner.query(`
      ALTER TABLE "subscription_plan" 
      ADD CONSTRAINT "FK_subscription_plan_program" 
      FOREIGN KEY ("programId") 
      REFERENCES "program"("id") 
      ON DELETE CASCADE
    `);

    // Create indexes for subscription_plan
    await queryRunner.query(`
      CREATE INDEX "IDX_subscription_plan_program_active" 
      ON "subscription_plan" ("programId", "active")
    `);

    // Create user_subscription table
    await queryRunner.query(`
      CREATE TABLE "user_subscription" (
        "id" BIGSERIAL NOT NULL,
        "userId" BIGINT NOT NULL,
        "programId" BIGINT NOT NULL,
        "subscriptionPlanId" BIGINT NOT NULL,
        "stripeSubscriptionId" CHARACTER VARYING(255),
        "status" CHARACTER VARYING(50) NOT NULL DEFAULT 'active',
        "currentPeriodStart" TIMESTAMP WITH TIME ZONE NOT NULL,
        "currentPeriodEnd" TIMESTAMP WITH TIME ZONE NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        CONSTRAINT "PK_user_subscription" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_subscription_status" CHECK ("status"::text = ANY (ARRAY['active'::character varying::text, 'cancelled'::character varying::text, 'expired'::character varying::text, 'past_due'::character varying::text]))
      )
    `);

    // Add foreign key constraints for user_subscription
    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      ADD CONSTRAINT "FK_user_subscription_user" 
      FOREIGN KEY ("userId") 
      REFERENCES "user"("id") 
      ON DELETE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      ADD CONSTRAINT "FK_user_subscription_program" 
      FOREIGN KEY ("programId") 
      REFERENCES "program"("id") 
      ON DELETE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      ADD CONSTRAINT "FK_user_subscription_plan" 
      FOREIGN KEY ("subscriptionPlanId") 
      REFERENCES "subscription_plan"("id") 
      ON DELETE CASCADE
    `);

    // Create indexes for user_subscription
    await queryRunner.query(`
      CREATE INDEX "IDX_user_subscription_program" 
      ON "user_subscription" ("programId")
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_user_subscription_stripe" 
      ON "user_subscription" ("stripeSubscriptionId") 
      WHERE "stripeSubscriptionId" IS NOT NULL
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_user_subscription_user_status" 
      ON "user_subscription" ("userId", "status")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop indexes for user_subscription
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_user_subscription_user_status"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_user_subscription_stripe"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_user_subscription_program"`,
    );

    // Drop foreign key constraints for user_subscription
    await queryRunner.query(
      `ALTER TABLE "user_subscription" DROP CONSTRAINT IF EXISTS "FK_user_subscription_plan"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_subscription" DROP CONSTRAINT IF EXISTS "FK_user_subscription_program"`,
    );
    await queryRunner.query(
      `ALTER TABLE "user_subscription" DROP CONSTRAINT IF EXISTS "FK_user_subscription_user"`,
    );

    // Drop user_subscription table
    await queryRunner.query(`DROP TABLE IF EXISTS "user_subscription"`);

    // Drop indexes for subscription_plan
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_subscription_plan_program_active"`,
    );

    // Drop foreign key constraint for subscription_plan
    await queryRunner.query(
      `ALTER TABLE "subscription_plan" DROP CONSTRAINT IF EXISTS "FK_subscription_plan_program"`,
    );

    // Drop subscription_plan table
    await queryRunner.query(`DROP TABLE IF EXISTS "subscription_plan"`);
  }
}

