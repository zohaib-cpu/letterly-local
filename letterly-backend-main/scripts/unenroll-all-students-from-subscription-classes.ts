#!/usr/bin/env ts-node

/**
 * Script: Unenroll All Students from Subscription Classes
 *
 * This script suspends all student enrollments from all subscription classes.
 * It updates user_link records to SUSPENDED status (soft delete).
 *
 * USAGE:
 * ------
 * 1. Using npm script (recommended):
 *    npm run unenroll:subscription-classes
 *
 * 2. Direct execution:
 *    ts-node scripts/unenroll-all-students-from-subscription-classes.ts
 *
 * 3. For a specific organization only:
 *    ORGANIZATION_ID=85 npm run unenroll:subscription-classes
 *
 * ENVIRONMENT VARIABLES:
 * ----------------------
 * Required (from .env file):
 *   - DATABASE_HOST: Database host address
 *   - DATABASE_PORT: Database port (default: 5432)
 *   - DATABASE_USER: Database username
 *   - DATABASE_PASSWORD: Database password
 *   - DATABASE_NAME: Database name
 *
 * Optional:
 *   - ORGANIZATION_ID: Limit unenrollment to a specific organization ID
 *                      If not set, processes all organizations
 *
 * BEHAVIOR:
 * ---------
 * - Suspends (soft deletes) all user_link records for subscription classes
 * - Sets userLinkStatusId to SUSPENDED (status ID: 3)
 * - Only affects subscription classes (isSubscriptionProgram = true)
 * - Does NOT delete student_class_status records (they remain for historical data)
 * - Safe to run multiple times (idempotent)
 *
 * WARNING:
 * --------
 * This script will suspend ALL student enrollments from ALL subscription classes
 * (or all in the specified organization if ORGANIZATION_ID is set).
 * Use with caution in production environments.
 *
 * EXAMPLE OUTPUT:
 * ---------------
 * 🚫 Unenrolling all students from all subscription classes...
 * ✅ Database connection established
 * 📋 Step 1: Finding all subscription classes...
 *    ✅ Found 3 subscription class(es)
 * 📊 Step 3: Counting existing enrollments...
 *    ✅ Found 450 enrollment(s) to suspend
 * 🚫 Step 4: Suspending enrollments...
 *    ✅ Suspended 450 enrollment(s)
 */

import { Client } from 'pg';
import { config } from 'dotenv';

// Load environment variables
config();

// Database connection
const dbConfig = {
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  ssl:
    process.env.NODE_ENV !== 'local' && process.env.DATABASE_HOST
      ? { rejectUnauthorized: false }
      : false,
};

const USER_LINK_TYPE_STUDENT_CLASS = 3;
const USER_LINK_STATUS_SUSPENDED = 3;

// Optional: Specify organization ID to limit unenrollment to a specific organization
// Set to null or undefined to process all organizations
const ORGANIZATION_ID: number | null = process.env.ORGANIZATION_ID
  ? parseInt(process.env.ORGANIZATION_ID)
  : null;

async function unenrollAllStudentsFromSubscriptionClasses(): Promise<void> {
  const client = new Client(dbConfig);

  try {
    console.log('🚫 Unenrolling all students from all subscription classes...');
    console.log('='.repeat(60));

    await client.connect();
    console.log('✅ Database connection established\n');

    // Step 1: Find all subscription classes
    console.log('📋 Step 1: Finding all subscription classes...');
    if (ORGANIZATION_ID) {
      console.log(`   ℹ️  Filtering to organization ID: ${ORGANIZATION_ID}`);
    } else {
      console.log('   ℹ️  Processing all organizations');
    }
    
    const subscriptionClassesQuery = `
      SELECT id, "className", "organizationId"
      FROM class
      WHERE "isSubscriptionProgram" = true
        AND "deletedAt" IS NULL
        ${ORGANIZATION_ID ? 'AND "organizationId" = $1' : ''}
      ORDER BY id ASC
    `;
    
    const subscriptionClassesResult = ORGANIZATION_ID
      ? await client.query(subscriptionClassesQuery, [ORGANIZATION_ID])
      : await client.query(subscriptionClassesQuery);

    if (subscriptionClassesResult.rows.length === 0) {
      console.log('   ℹ️  No subscription classes found. Nothing to do.');
      return;
    }

    const subscriptionClasses = subscriptionClassesResult.rows;
    const subscriptionClassIds = subscriptionClasses.map((c: any) => c.id);
    console.log(
      `   ✅ Found ${subscriptionClasses.length} subscription class(es):`,
    );
    subscriptionClasses.forEach((c: any, index: number) => {
      console.log(
        `      ${index + 1}. ID: ${c.id}, Name: "${c.className}", Org: ${c.organizationId}`,
      );
    });

    // Step 2: Get user_link_object_type for CLASSES
    console.log('\n🔗 Step 2: Getting user link object type...');
    const objectTypeResult = await client.query(`
      SELECT id
      FROM user_link_object_type
      WHERE code = 'class'
      LIMIT 1
    `);

    if (objectTypeResult.rows.length === 0) {
      throw new Error('User link object type "class" not found');
    }

    const objectTypeId = objectTypeResult.rows[0].id;
    console.log(`   ✅ Found object type ID: ${objectTypeId}`);

    // Step 3: Count existing enrollments
    console.log('\n📊 Step 3: Counting existing enrollments...');
    const enrollmentCountResult = await client.query(`
      SELECT COUNT(*) as count
      FROM user_link
      WHERE "toId" = ANY($1::bigint[])
        AND "userLinkTypeId" = $2
        AND "userLinkObjectTypeId" = $3
        AND "deletedAt" IS NULL
    `, [
      subscriptionClassIds,
      USER_LINK_TYPE_STUDENT_CLASS,
      objectTypeId,
    ]);

    const enrollmentCount = parseInt(enrollmentCountResult.rows[0].count);
    console.log(`   ✅ Found ${enrollmentCount} enrollment(s) to suspend`);

    if (enrollmentCount === 0) {
      console.log('   ℹ️  No enrollments to suspend. Nothing to do.');
      return;
    }

    // Step 4: Suspend all enrollments (soft delete by setting status to SUSPENDED)
    console.log('\n🚫 Step 4: Suspending enrollments...');
    const suspendResult = await client.query(`
      UPDATE user_link
      SET 
        "userLinkStatusId" = $1,
        "updatedAt" = $2
      WHERE "toId" = ANY($3::bigint[])
        AND "userLinkTypeId" = $4
        AND "userLinkObjectTypeId" = $5
        AND "userLinkStatusId" != $1
        AND "deletedAt" IS NULL
    `, [
      USER_LINK_STATUS_SUSPENDED,
      new Date(),
      subscriptionClassIds,
      USER_LINK_TYPE_STUDENT_CLASS,
      objectTypeId,
    ]);

    const suspendedCount = suspendResult.rowCount || 0;
    console.log(`   ✅ Suspended ${suspendedCount} enrollment(s)`);

    // Step 5: Summary
    console.log('\n' + '='.repeat(60));
    console.log('✅ Unenrollment completed successfully!');
    console.log(`   Subscription Classes: ${subscriptionClasses.length}`);
    console.log(`   Suspended Enrollments: ${suspendedCount}`);
    console.log('='.repeat(60));
    console.log('\n   ℹ️  Note: Enrollments are suspended (not deleted)');
    console.log('   ℹ️  Student class status records are not modified');
  } catch (error) {
    console.error('\n❌ Error unenrolling students:', error.message);
    throw error;
  } finally {
    await client.end();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the script
if (require.main === module) {
  unenrollAllStudentsFromSubscriptionClasses()
    .then(() => {
      console.log('\n✨ Script execution completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Script execution failed:', error);
      process.exit(1);
    });
}

export { unenrollAllStudentsFromSubscriptionClasses };

