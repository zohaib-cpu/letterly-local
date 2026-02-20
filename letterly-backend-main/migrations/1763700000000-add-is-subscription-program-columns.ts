import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddIsSubscriptionProgramColumns1763700000000
  implements MigrationInterface
{
  name = 'AddIsSubscriptionProgramColumns1763700000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Step 1: Add columns as nullable initially
    // Add isSubscriptionProgram to class table
    await queryRunner.query(
      `ALTER TABLE "class" ADD "isSubscriptionProgram" boolean`,
    );

    // Add isSubscriptionProgram to class_topic table
    await queryRunner.query(
      `ALTER TABLE "class_topic" ADD "isSubscriptionProgram" boolean`,
    );

    // Add isSubscriptionProgram to assignment table
    await queryRunner.query(
      `ALTER TABLE "assignment" ADD "isSubscriptionProgram" boolean`,
    );

    // Step 2: Backfill data using existing JOIN queries
    // Backfill class.isSubscriptionProgram
    // This checks if the class belongs to any course that is part of a subscription program
    await queryRunner.query(`
      UPDATE "class" c
      SET "isSubscriptionProgram" = EXISTS (
        SELECT 1 
        FROM "class_course" cc
        INNER JOIN "course" co ON co.id = cc."courseId"
        INNER JOIN "program" p ON p.id = co."programId"
        WHERE cc."classId" = c.id
          AND p.subscription = true
          AND co."deletedAt" IS NULL
          AND p."deletedAt" IS NULL
      )
    `);

    // Backfill class_topic.isSubscriptionProgram
    // This copies the value from the parent class
    await queryRunner.query(`
      UPDATE "class_topic" ct
      SET "isSubscriptionProgram" = (
        SELECT c."isSubscriptionProgram"
        FROM "class" c
        WHERE c.id = ct."classId"
      )
    `);

    // Backfill assignment.isSubscriptionProgram
    // This copies the value from the parent class via class_topic
    await queryRunner.query(`
      UPDATE "assignment" a
      SET "isSubscriptionProgram" = (
        SELECT c."isSubscriptionProgram"
        FROM "class_topic" ct
        INNER JOIN "class" c ON c.id = ct."classId"
        WHERE ct.id = a."classTopicId"
      )
    `);

    // Step 3: Set columns to NOT NULL after backfill
    // Set default value for any remaining NULL values (shouldn't happen, but safety first)
    await queryRunner.query(`
      UPDATE "class" SET "isSubscriptionProgram" = false WHERE "isSubscriptionProgram" IS NULL
    `);
    await queryRunner.query(`
      UPDATE "class_topic" SET "isSubscriptionProgram" = false WHERE "isSubscriptionProgram" IS NULL
    `);
    await queryRunner.query(`
      UPDATE "assignment" SET "isSubscriptionProgram" = false WHERE "isSubscriptionProgram" IS NULL
    `);

    // Now set NOT NULL constraint with default value
    await queryRunner.query(`
      ALTER TABLE "class" 
      ALTER COLUMN "isSubscriptionProgram" SET NOT NULL,
      ALTER COLUMN "isSubscriptionProgram" SET DEFAULT false
    `);

    await queryRunner.query(`
      ALTER TABLE "class_topic" 
      ALTER COLUMN "isSubscriptionProgram" SET NOT NULL,
      ALTER COLUMN "isSubscriptionProgram" SET DEFAULT false
    `);

    await queryRunner.query(`
      ALTER TABLE "assignment" 
      ALTER COLUMN "isSubscriptionProgram" SET NOT NULL,
      ALTER COLUMN "isSubscriptionProgram" SET DEFAULT false
    `);

    // Step 4: Add indexes for performance optimization
    // These indexes will speed up queries filtering by subscription program status
    await queryRunner.query(`
      CREATE INDEX "IDX_class_is_subscription_program" 
      ON "class" ("isSubscriptionProgram")
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_class_topic_is_subscription_program" 
      ON "class_topic" ("isSubscriptionProgram")
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_assignment_is_subscription_program" 
      ON "assignment" ("isSubscriptionProgram")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Drop indexes first
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_assignment_is_subscription_program"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_class_topic_is_subscription_program"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "IDX_class_is_subscription_program"`,
    );

    // Drop columns
    await queryRunner.query(
      `ALTER TABLE "assignment" DROP COLUMN "isSubscriptionProgram"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class_topic" DROP COLUMN "isSubscriptionProgram"`,
    );
    await queryRunner.query(
      `ALTER TABLE "class" DROP COLUMN "isSubscriptionProgram"`,
    );
  }
}

