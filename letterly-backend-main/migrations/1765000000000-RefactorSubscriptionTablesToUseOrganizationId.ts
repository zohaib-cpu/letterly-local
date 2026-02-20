import { MigrationInterface, QueryRunner } from 'typeorm';

export class RefactorSubscriptionTablesToUseOrganizationId1765000000000
  implements MigrationInterface
{
  name = 'RefactorSubscriptionTablesToUseOrganizationId1765000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Step 1: Add organizationId columns to both tables
    await queryRunner.query(`
      ALTER TABLE "subscription_plan" 
      ADD COLUMN "organizationId" BIGINT
    `);

    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      ADD COLUMN "organizationId" BIGINT
    `);

    // Step 2: Migrate existing data - populate organizationId from program table
    await queryRunner.query(`
      UPDATE "subscription_plan" sp
      SET "organizationId" = p."organizationId"
      FROM "program" p
      WHERE sp."programId" = p.id
    `);

    await queryRunner.query(`
      UPDATE "user_subscription" us
      SET "organizationId" = p."organizationId"
      FROM "program" p
      WHERE us."programId" = p.id
    `);

    // Step 3: Make organizationId NOT NULL
    await queryRunner.query(`
      ALTER TABLE "subscription_plan" 
      ALTER COLUMN "organizationId" SET NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      ALTER COLUMN "organizationId" SET NOT NULL
    `);

    // Step 4: Drop old indexes that use programId
    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_subscription_plan_program_active"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_user_subscription_program"
    `);

    // Step 5: Drop foreign key constraints for programId
    await queryRunner.query(`
      ALTER TABLE "subscription_plan" 
      DROP CONSTRAINT IF EXISTS "FK_subscription_plan_program"
    `);

    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      DROP CONSTRAINT IF EXISTS "FK_user_subscription_program"
    `);

    // Step 6: Add foreign key constraints for organizationId
    await queryRunner.query(`
      ALTER TABLE "subscription_plan" 
      ADD CONSTRAINT "FK_subscription_plan_organization" 
      FOREIGN KEY ("organizationId") 
      REFERENCES "organization"("id") 
      ON DELETE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      ADD CONSTRAINT "FK_user_subscription_organization" 
      FOREIGN KEY ("organizationId") 
      REFERENCES "organization"("id") 
      ON DELETE CASCADE
    `);

    // Step 7: Create new indexes with organizationId
    await queryRunner.query(`
      CREATE INDEX "IDX_subscription_plan_organization_active" 
      ON "subscription_plan" ("organizationId", "active")
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_user_subscription_organization" 
      ON "user_subscription" ("organizationId")
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_user_subscription_user_organization" 
      ON "user_subscription" ("userId", "organizationId")
    `);

    // Step 8: Drop programId columns
    await queryRunner.query(`
      ALTER TABLE "subscription_plan" 
      DROP COLUMN "programId"
    `);

    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      DROP COLUMN "programId"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Step 1: Add programId columns back
    await queryRunner.query(`
      ALTER TABLE "subscription_plan" 
      ADD COLUMN "programId" BIGINT
    `);

    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      ADD COLUMN "programId" BIGINT
    `);

    // Step 2: Migrate data back - get first program for each organization
    // Note: This is a lossy migration - we can't perfectly restore programId
    // We'll use the first subscription program found for each organization
    await queryRunner.query(`
      UPDATE "subscription_plan" sp
      SET "programId" = (
        SELECT p.id 
        FROM "program" p 
        WHERE p."organizationId" = sp."organizationId" 
          AND p.subscription = true 
          AND p."deletedAt" IS NULL 
        ORDER BY p.id 
        LIMIT 1
      )
    `);

    await queryRunner.query(`
      UPDATE "user_subscription" us
      SET "programId" = (
        SELECT p.id 
        FROM "program" p 
        WHERE p."organizationId" = us."organizationId" 
          AND p.subscription = true 
          AND p."deletedAt" IS NULL 
        ORDER BY p.id 
        LIMIT 1
      )
    `);

    // Step 3: Drop new indexes
    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_user_subscription_user_organization"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_user_subscription_organization"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_subscription_plan_organization_active"
    `);

    // Step 4: Drop foreign key constraints for organizationId
    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      DROP CONSTRAINT IF EXISTS "FK_user_subscription_organization"
    `);

    await queryRunner.query(`
      ALTER TABLE "subscription_plan" 
      DROP CONSTRAINT IF EXISTS "FK_subscription_plan_organization"
    `);

    // Step 5: Add back foreign key constraints for programId
    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      ADD CONSTRAINT "FK_user_subscription_program" 
      FOREIGN KEY ("programId") 
      REFERENCES "program"("id") 
      ON DELETE CASCADE
    `);

    await queryRunner.query(`
      ALTER TABLE "subscription_plan" 
      ADD CONSTRAINT "FK_subscription_plan_program" 
      FOREIGN KEY ("programId") 
      REFERENCES "program"("id") 
      ON DELETE CASCADE
    `);

    // Step 6: Create old indexes
    await queryRunner.query(`
      CREATE INDEX "IDX_user_subscription_program" 
      ON "user_subscription" ("programId")
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_subscription_plan_program_active" 
      ON "subscription_plan" ("programId", "active")
    `);

    // Step 7: Make programId NOT NULL
    await queryRunner.query(`
      ALTER TABLE "subscription_plan" 
      ALTER COLUMN "programId" SET NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      ALTER COLUMN "programId" SET NOT NULL
    `);

    // Step 8: Drop organizationId columns
    await queryRunner.query(`
      ALTER TABLE "user_subscription" 
      DROP COLUMN "organizationId"
    `);

    await queryRunner.query(`
      ALTER TABLE "subscription_plan" 
      DROP COLUMN "organizationId"
    `);
  }
}

