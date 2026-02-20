#!/usr/bin/env ts-node

/**
 * Script: Enroll All Students to Subscription Classes
 *
 * This script enrolls all student users to all subscription classes within their respective organizations.
 * It creates user_link records for class enrollment and student_class_status records for progress tracking.
 *
 * USAGE:
 * ------
 * 1. Using npm script (recommended):
 *    npm run enroll:subscription-classes
 *
 * 2. Direct execution:
 *    ts-node scripts/enroll-all-students-to-subscription-classes.ts
 *
 * 3. For a specific organization only:
 *    ORGANIZATION_ID=85 npm run enroll:subscription-classes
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
 *   - ORGANIZATION_ID: Limit enrollment to a specific organization ID
 *                      If not set, processes all organizations
 *
 * BEHAVIOR:
 * ---------
 * - Only enrolls students to subscription classes in their own organization
 * - Skips students already enrolled (idempotent - safe to run multiple times)
 * - Creates user_link records for class enrollment
 * - Creates student_class_status records for progress tracking
 * - Reports statistics: total enrollments, skipped existing, skipped org mismatches
 *
 * EXAMPLE OUTPUT:
 * ---------------
 * 📚 Enrolling all students to all subscription classes...
 * ✅ Database connection established
 * 📋 Step 1: Finding all subscription classes...
 *    ✅ Found 3 subscription class(es)
 * 👥 Step 2: Finding all student users...
 *    ✅ Found 150 student(s)
 * ✨ Step 4: Enrolling students to subscription classes...
 *    ✅ Created 450 new enrollment(s)
 *    ⏭️  Skipped 0 existing enrollment(s)
 *    🚫 Skipped 25 enrollment(s) due to organization mismatch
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

const USER_TYPE_STUDENT = 1;
const USER_LINK_TYPE_STUDENT_CLASS = 3;
const USER_LINK_STATUS_ACTIVE = 1;

// Optional: Specify organization ID to limit enrollment to a specific organization
// Set to null or undefined to process all organizations
const ORGANIZATION_ID: number | null = process.env.ORGANIZATION_ID
  ? parseInt(process.env.ORGANIZATION_ID)
  : null;

async function enrollAllStudentsToSubscriptionClasses(): Promise<void> {
  const client = new Client(dbConfig);

  try {
    console.log('📚 Enrolling all students to all subscription classes...');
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
        AND active = true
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
    console.log(
      `   ✅ Found ${subscriptionClasses.length} subscription class(es):`,
    );
    subscriptionClasses.forEach((c: any, index: number) => {
      console.log(
        `      ${index + 1}. ID: ${c.id}, Name: "${c.className}", Org: ${c.organizationId}`,
      );
    });

    // Step 2: Find all student users
    console.log('\n👥 Step 2: Finding all student users...');
    const studentsQuery = `
      SELECT u.id, u."fullUserName", u."organizationId"
      FROM "user" u
      WHERE u."userTypeId" = ${ORGANIZATION_ID ? '$2' : '$1'}
        AND u."deletedAt" IS NULL
        ${ORGANIZATION_ID ? 'AND u."organizationId" = $1' : ''}
      ORDER BY u.id ASC
    `;
    
    const studentsResult = ORGANIZATION_ID
      ? await client.query(studentsQuery, [ORGANIZATION_ID, USER_TYPE_STUDENT])
      : await client.query(studentsQuery, [USER_TYPE_STUDENT]);

    if (studentsResult.rows.length === 0) {
      console.log('   ℹ️  No students found. Nothing to do.');
      return;
    }

    const students = studentsResult.rows;
    console.log(`   ✅ Found ${students.length} student(s)`);

    // Step 3: Get user_link_object_type for CLASSES
    console.log('\n🔗 Step 3: Getting user link object type...');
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

    // Step 4: Enroll students to subscription classes (only same organization)
    console.log('\n✨ Step 4: Enrolling students to subscription classes...');
    console.log('   ℹ️  Only enrolling students to classes in their own organization');
    let totalEnrollments = 0;
    let skippedEnrollments = 0;
    let skippedOrgMismatch = 0;

    for (const student of students) {
      for (const subscriptionClass of subscriptionClasses) {
        // Only enroll if student and class are in the same organization
        if (student.organizationId !== subscriptionClass.organizationId) {
          skippedOrgMismatch++;
          continue;
        }

        // Check if already enrolled
        const existingEnrollment = await client.query(`
          SELECT id
          FROM user_link
          WHERE "fromId" = $1
            AND "toId" = $2
            AND "userLinkTypeId" = $3
            AND "userLinkObjectTypeId" = $4
            AND "deletedAt" IS NULL
          LIMIT 1
        `, [
          student.id,
          subscriptionClass.id,
          USER_LINK_TYPE_STUDENT_CLASS,
          objectTypeId,
        ]);

        if (existingEnrollment.rows.length > 0) {
          skippedEnrollments++;
          continue;
        }

        // Create enrollment
        await client.query(`
          INSERT INTO user_link (
            "fromId",
            "toId",
            "userLinkTypeId",
            "userLinkObjectTypeId",
            "userLinkStatusId",
            "createdAt",
            "updatedAt"
          ) VALUES ($1, $2, $3, $4, $5, $6, $7)
        `, [
          student.id,
          subscriptionClass.id,
          USER_LINK_TYPE_STUDENT_CLASS,
          objectTypeId,
          USER_LINK_STATUS_ACTIVE,
          new Date(),
          new Date(),
        ]);

        totalEnrollments++;
      }
    }

    console.log(`   ✅ Created ${totalEnrollments} new enrollment(s)`);
    console.log(`   ⏭️  Skipped ${skippedEnrollments} existing enrollment(s)`);
    console.log(`   🚫 Skipped ${skippedOrgMismatch} enrollment(s) due to organization mismatch`);

    // Step 5: Create student_class_status records (only same organization)
    console.log('\n📊 Step 5: Creating student class status records...');
    console.log('   ℹ️  Only creating status records for students in same organization');
    let totalStatusRecords = 0;
    let skippedStatusRecords = 0;
    let skippedStatusOrgMismatch = 0;

    // Get STUDENT_PROGRESS.NOT_STARTED (usually ID 1)
    const progressResult = await client.query(`
      SELECT id
      FROM student_progress
      WHERE code = 'NOT_STARTED'
      LIMIT 1
    `);

    if (progressResult.rows.length === 0) {
      console.log('   ⚠️  Student progress "NOT_STARTED" not found, skipping status records');
    } else {
      const notStartedProgressId = progressResult.rows[0].id;

      for (const student of students) {
        for (const subscriptionClass of subscriptionClasses) {
          // Only create status if student and class are in the same organization
          if (student.organizationId !== subscriptionClass.organizationId) {
            skippedStatusOrgMismatch++;
            continue;
          }

          // Check if status already exists
          const existingStatus = await client.query(`
            SELECT id
            FROM student_class_status
            WHERE "userId" = $1
              AND "classId" = $2
              AND "deletedAt" IS NULL
            LIMIT 1
          `, [student.id, subscriptionClass.id]);

          if (existingStatus.rows.length > 0) {
            skippedStatusRecords++;
            continue;
          }

          // Create status record
          await client.query(`
            INSERT INTO student_class_status (
              "userId",
              "classId",
              "organizationId",
              "classClosed",
              "averageGrade",
              "studentProgressId",
              "createdAt",
              "updatedAt"
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
          `, [
            student.id,
            subscriptionClass.id,
            subscriptionClass.organizationId,
            false,
            0,
            notStartedProgressId,
            new Date(),
            new Date(),
          ]);

          totalStatusRecords++;
        }
      }

      console.log(`   ✅ Created ${totalStatusRecords} new status record(s)`);
      console.log(`   ⏭️  Skipped ${skippedStatusRecords} existing status record(s)`);
      console.log(`   🚫 Skipped ${skippedStatusOrgMismatch} status record(s) due to organization mismatch`);
    }

    // Step 6: Summary
    console.log('\n' + '='.repeat(60));
    console.log('✅ Enrollment completed successfully!');
    console.log(`   Students: ${students.length}`);
    console.log(`   Subscription Classes: ${subscriptionClasses.length}`);
    console.log(`   New Enrollments: ${totalEnrollments}`);
    console.log(`   New Status Records: ${totalStatusRecords}`);
    console.log(`   Skipped (Org Mismatch): ${skippedOrgMismatch} enrollments, ${skippedStatusOrgMismatch} status records`);
    console.log('='.repeat(60));
  } catch (error) {
    console.error('\n❌ Error enrolling students:', error.message);
    throw error;
  } finally {
    await client.end();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the script
if (require.main === module) {
  enrollAllStudentsToSubscriptionClasses()
    .then(() => {
      console.log('\n✨ Script execution completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n💥 Script execution failed:', error);
      process.exit(1);
    });
}

export { enrollAllStudentsToSubscriptionClasses };

