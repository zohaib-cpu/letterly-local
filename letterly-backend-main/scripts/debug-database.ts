#!/usr/bin/env ts-node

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
  ssl: process.env.DATABASE_HOST ? { rejectUnauthorized: false } : false,
};

interface TableInfo {
  table_name: string;
  row_count: number;
  size_pretty: string;
  size_bytes: number;
}

interface OrphanCheck {
  table: string;
  description: string;
  count: number;
  query: string;
}

async function debugDatabase(): Promise<void> {
  const client = new Client(dbConfig);

  try {
    console.log('🔍 Comprehensive Database Analysis...');
    console.log('='.repeat(60));

    await client.connect();
    console.log('✅ Database connection established');

    // 1. Database Overview
    await showDatabaseOverview(client);
    
    // 2. Table Sizes and Counts
    await showTableSizesAndCounts(client);
    
    // 3. User Analysis
    await analyzeUsers(client);
    
    // 4. Assignment and Submission Analysis
    await analyzeAssignmentsAndSubmissions(client);
    
    // 5. Document Analysis
    await analyzeDocuments(client);
    
    // 6. Class and Organization Analysis
    await analyzeClassesAndOrganizations(client);
    
    // 7. Data Integrity Checks
    await checkDataIntegrity(client);
    
    // 8. Performance Analysis
    await analyzePerformance(client);
    
    // 9. Stale Data Detection
    await detectStaleData(client);
    
    // 10. Recent Activity Analysis
    await analyzeRecentActivity(client);

    console.log('\n' + '='.repeat(60));
    console.log('✅ Comprehensive database analysis completed!');
  } catch (error) {
    console.error('❌ Error analyzing database:', error);
    throw error;
  } finally {
    await client.end();
    console.log('🔌 Database connection closed');
  }
}

async function showDatabaseOverview(client: Client): Promise<void> {
  console.log('\n📊 DATABASE OVERVIEW');
  console.log('-'.repeat(40));

  // Database size
  const dbSizeResult = await client.query(`
    SELECT pg_size_pretty(pg_database_size(current_database())) as database_size,
           pg_database_size(current_database()) as size_bytes
  `);
  console.log(`Database Size: ${dbSizeResult.rows[0].database_size}`);

  // Connection info
  const connectionInfo = await client.query(`
    SELECT current_database() as database_name,
           current_user as connected_user,
           version() as postgres_version
  `);
  console.log(`Database: ${connectionInfo.rows[0].database_name}`);
  console.log(`User: ${connectionInfo.rows[0].connected_user}`);
  console.log(
    `PostgreSQL: ${connectionInfo.rows[0].postgres_version.split(' ')[1]}`,
  );

  // Total tables
  const tableCountResult = await client.query(`
    SELECT COUNT(*) as table_count 
    FROM information_schema.tables 
    WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
  `);
  console.log(`Total Tables: ${tableCountResult.rows[0].table_count}`);
}

async function showTableSizesAndCounts(client: Client): Promise<void> {
  console.log('\n📋 TABLE SIZES & ROW COUNTS');
  console.log('-'.repeat(40));

  const tableSizesResult = await client.query(`
    SELECT 
      schemaname,
      relname as table_name,
      COALESCE(n_tup_ins - n_tup_del, 0) as row_count,
      pg_size_pretty(pg_total_relation_size(schemaname||'.'||relname)) as size_pretty,
      pg_total_relation_size(schemaname||'.'||relname) as size_bytes
    FROM pg_stat_user_tables 
    WHERE schemaname = 'public'
    ORDER BY pg_total_relation_size(schemaname||'.'||relname) DESC
    LIMIT 20
  `);

  console.log('Top 20 Tables by Size:');
  console.log('Table Name'.padEnd(30) + 'Rows'.padEnd(12) + 'Size');
  console.log('-'.repeat(60));
  
  let totalRows = 0;
  tableSizesResult.rows.forEach((row: TableInfo) => {
    totalRows += parseInt(row.row_count.toString());
    console.log(
      `${row.table_name.padEnd(30)}${row.row_count.toString().padEnd(12)}${row.size_pretty}`
    );
  });

  console.log('-'.repeat(60));
  console.log(`Total Rows (top 20): ${totalRows.toLocaleString()}`);

  // Tables with most rows
  const rowCountResult = await client.query(`
    SELECT 
      relname as table_name,
      COALESCE(n_tup_ins - n_tup_del, 0) as row_count
    FROM pg_stat_user_tables 
    WHERE schemaname = 'public' AND (n_tup_ins - n_tup_del) > 0
    ORDER BY (n_tup_ins - n_tup_del) DESC
    LIMIT 10
  `);

  console.log('\nTables with Most Rows:');
  rowCountResult.rows.forEach((row) => {
    console.log(`  ${row.table_name}: ${row.row_count.toLocaleString()} rows`);
  });
}

async function analyzeUsers(client: Client): Promise<void> {
  console.log('\n👥 USER ANALYSIS');
  console.log('-'.repeat(40));

  // User types with counts
  const userTypesResult = await client.query(`
    SELECT ut."userType", COUNT(u.id) as count,
           COUNT(CASE WHEN u.active = true THEN 1 END) as active_count,
           COUNT(CASE WHEN u.active = false THEN 1 END) as inactive_count
    FROM user_type ut
    LEFT JOIN "user" u ON u."userTypeId" = ut.id
    GROUP BY ut.id, ut."userType"
    ORDER BY COUNT(u.id) DESC
  `);

  console.log('Users by Type:');
  userTypesResult.rows.forEach((row) => {
    console.log(`  ${row.userType}: ${row.count} total (${row.active_count} active, ${row.inactive_count} inactive)`);
  });

  // Recent user registrations
  const recentUsersResult = await client.query(`
    SELECT DATE_TRUNC('day', "createdAt") as registration_date, COUNT(*) as new_users
    FROM "user"
    WHERE "createdAt" >= NOW() - INTERVAL '30 days'
    GROUP BY DATE_TRUNC('day', "createdAt")
    ORDER BY registration_date DESC
    LIMIT 10
  `);

  if (recentUsersResult.rows.length > 0) {
    console.log('\nRecent User Registrations (Last 30 days):');
    recentUsersResult.rows.forEach((row) => {
      const date = new Date(row.registration_date).toLocaleDateString();
      console.log(`  ${date}: ${row.new_users} new users`);
    });
  }

  // Users without email verification
  const unverifiedEmailsResult = await client.query(`
    SELECT COUNT(*) as count
    FROM "user" u
    JOIN user_email ue ON u."userEmailId" = ue.id
    WHERE u."emailPendingVerification" = true OR ue.email IS NULL
  `);
  
  if (parseInt(unverifiedEmailsResult.rows[0].count) > 0) {
    console.log(`\n⚠️  Unverified emails: ${unverifiedEmailsResult.rows[0].count} users`);
  }

  // Users by organization
  const usersByOrgResult = await client.query(`
    SELECT o."organizationName", COUNT(u.id) as user_count
    FROM organization o
    LEFT JOIN "user" u ON u."organizationId" = o.id
    GROUP BY o.id, o."organizationName"
    ORDER BY COUNT(u.id) DESC
    LIMIT 10
  `);

  console.log('\nUsers by Organization:');
  usersByOrgResult.rows.forEach((row) => {
    console.log(`  ${row.organizationName}: ${row.user_count} users`);
  });
}

async function analyzeAssignmentsAndSubmissions(client: Client): Promise<void> {
  console.log('\n📝 ASSIGNMENTS & SUBMISSIONS ANALYSIS');
  console.log('-'.repeat(40));

  // Assignment counts by type
  const assignmentTypesResult = await client.query(`
    SELECT at."assignmentType", COUNT(a.id) as count,
           COUNT(CASE WHEN a.active = true THEN 1 END) as active_count
    FROM assignment_type at
    LEFT JOIN assignment a ON a."assignmentTypeId" = at.id
    GROUP BY at.id, at."assignmentType"
    ORDER BY COUNT(a.id) DESC
  `);

  console.log('Assignments by Type:');
  assignmentTypesResult.rows.forEach((row) => {
    console.log(`  ${row.assignmentType}: ${row.count} total (${row.active_count} active)`);
  });

  // Submission statistics
  const submissionStatsResult = await client.query(`
    SELECT 
      COUNT(*) as total_submissions,
      COUNT(CASE WHEN "submissionAt" >= NOW() - INTERVAL '7 days' THEN 1 END) as submissions_last_week,
      COUNT(CASE WHEN "submissionAt" >= NOW() - INTERVAL '30 days' THEN 1 END) as submissions_last_month,
      AVG(EXTRACT(EPOCH FROM ("submissionAt" - "createdAt"))/3600) as avg_completion_hours
    FROM submission
    WHERE "deletedAt" IS NULL
  `);

  const stats = submissionStatsResult.rows[0];
  console.log('\nSubmission Statistics:');
  console.log(`  Total Submissions: ${stats.total_submissions}`);
  console.log(`  Last 7 days: ${stats.submissions_last_week}`);
  console.log(`  Last 30 days: ${stats.submissions_last_month}`);
  if (stats.avg_completion_hours) {
    console.log(`  Avg completion time: ${parseFloat(stats.avg_completion_hours).toFixed(1)} hours`);
  }

  // Assignment progress analysis
  try {
    const progressResult = await client.query(`
      SELECT 
        aost."assignmentOverallStatusType",
        COUNT(*) as count
      FROM assignment_progress ap
      JOIN assignment_overall_status_type aost ON ap."assignmentOverallStatusTypeId" = aost.id
      WHERE ap."deletedAt" IS NULL
      GROUP BY aost.id, aost."assignmentOverallStatusType"
      ORDER BY COUNT(*) DESC
    `);

    if (progressResult.rows.length > 0) {
      console.log('\nAssignment Progress Status:');
      progressResult.rows.forEach((row) => {
        console.log(`  ${row.assignmentOverallStatusType}: ${row.count}`);
      });
    }
  } catch (error) {
    console.log('\n⚠️  Assignment progress table not available');
  }
}

async function analyzeDocuments(client: Client): Promise<void> {
  console.log('\n📄 DOCUMENT ANALYSIS');
  console.log('-'.repeat(40));

  // Document counts by type
  const docTypesResult = await client.query(`
    SELECT dt."documentTypeName", COUNT(d.id) as count,
           COUNT(CASE WHEN d.published = true THEN 1 END) as published_count
    FROM document_type dt
    LEFT JOIN document d ON d."documentTypeId" = dt.id
    WHERE d."deletedAt" IS NULL OR d."deletedAt" IS NULL
    GROUP BY dt.id, dt."documentTypeName"
    ORDER BY COUNT(d.id) DESC
  `);

  console.log('Documents by Type:');
  docTypesResult.rows.forEach((row) => {
    console.log(`  ${row.documentTypeName}: ${row.count} total (${row.published_count} published)`);
  });

  // Document storage analysis
  const storageResult = await client.query(`
    SELECT 
      db."bucketName",
      COUNT(d.id) as document_count
    FROM document_bucket db
    LEFT JOIN document d ON d."documentBucketId" = db.id
    WHERE d."deletedAt" IS NULL
    GROUP BY db.id, db."bucketName"
    ORDER BY COUNT(d.id) DESC
  `);

  console.log('\nDocuments by Storage Bucket:');
  storageResult.rows.forEach((row) => {
    console.log(`  ${row.bucketName}: ${row.document_count} documents`);
  });

  // Recent document uploads
  const recentDocsResult = await client.query(`
    SELECT DATE_TRUNC('day', "createdAt") as upload_date, COUNT(*) as uploads
    FROM document
    WHERE "createdAt" >= NOW() - INTERVAL '30 days' AND "deletedAt" IS NULL
    GROUP BY DATE_TRUNC('day', "createdAt")
    ORDER BY upload_date DESC
    LIMIT 10
  `);

  if (recentDocsResult.rows.length > 0) {
    console.log('\nRecent Document Uploads (Last 30 days):');
    recentDocsResult.rows.forEach((row) => {
      const date = new Date(row.upload_date).toLocaleDateString();
      console.log(`  ${date}: ${row.uploads} uploads`);
    });
  }
}

async function analyzeClassesAndOrganizations(client: Client): Promise<void> {
  console.log('\n🏫 CLASSES & ORGANIZATIONS ANALYSIS');
  console.log('-'.repeat(40));

  // Organizations
  const orgStatsResult = await client.query(`
    SELECT 
      COUNT(*) as total_orgs,
      COUNT(CASE WHEN "deletedAt" IS NULL THEN 1 END) as active_orgs
    FROM organization
  `);

  console.log(`Organizations: ${orgStatsResult.rows[0].active_orgs} active / ${orgStatsResult.rows[0].total_orgs} total`);

  // Classes by organization
  const classesByOrgResult = await client.query(`
    SELECT o."organizationName", COUNT(c.id) as class_count,
           COUNT(CASE WHEN c.active = true THEN 1 END) as active_classes
    FROM organization o
    LEFT JOIN class c ON c."organizationId" = o.id AND c."deletedAt" IS NULL
    GROUP BY o.id, o."organizationName"
    ORDER BY COUNT(c.id) DESC
    LIMIT 10
  `);

  console.log('\nClasses by Organization:');
  classesByOrgResult.rows.forEach((row) => {
    console.log(`  ${row.organizationName}: ${row.class_count} total (${row.active_classes} active)`);
  });

  // Class topics
  const classTopicsResult = await client.query(`
    SELECT 
      COUNT(*) as total_topics,
      COUNT(CASE WHEN active = true THEN 1 END) as active_topics
    FROM class_topic
    WHERE "deletedAt" IS NULL
  `);

  console.log(`\nClass Topics: ${classTopicsResult.rows[0].active_topics} active / ${classTopicsResult.rows[0].total_topics} total`);

  // Programs and courses
  const programsResult = await client.query(`
    SELECT 
      COUNT(DISTINCT p.id) as total_programs,
      COUNT(DISTINCT c.id) as total_courses,
      AVG(p."costUSD") as avg_program_cost
    FROM program p
    LEFT JOIN course c ON c."programId" = p.id
    WHERE p."deletedAt" IS NULL
  `);

  const progStats = programsResult.rows[0];
  console.log(`\nPrograms: ${progStats.total_programs}`);
  console.log(`Courses: ${progStats.total_courses}`);
  if (progStats.avg_program_cost) {
    console.log(`Average Program Cost: $${parseFloat(progStats.avg_program_cost).toFixed(2)}`);
  }
}

async function checkDataIntegrity(client: Client): Promise<void> {
  console.log('\n🔍 DATA INTEGRITY CHECKS');
  console.log('-'.repeat(40));

  const issues: string[] = [];

  // Check for orphaned records
  const orphanChecks: OrphanCheck[] = [
    {
      table: 'assignment',
      description: 'Assignments with invalid organization',
      query: `SELECT COUNT(*) as count FROM assignment a WHERE NOT EXISTS (SELECT 1 FROM organization o WHERE o.id = a."organizationId") AND a."deletedAt" IS NULL`,
      count: 0,
    },
    {
      table: 'user',
      description: 'Users with invalid user type',
      query: `SELECT COUNT(*) as count FROM "user" u WHERE NOT EXISTS (SELECT 1 FROM user_type ut WHERE ut.id = u."userTypeId") AND u."deletedAt" IS NULL`,
      count: 0,
    },
    {
      table: 'submission',
      description: 'Submissions with invalid assignment',
      query: `SELECT COUNT(*) as count FROM submission s WHERE NOT EXISTS (SELECT 1 FROM assignment a WHERE a.id = s."assignmentId") AND s."deletedAt" IS NULL`,
      count: 0,
    },
    {
      table: 'document',
      description: 'Documents with invalid organization',
      query: `SELECT COUNT(*) as count FROM document d WHERE NOT EXISTS (SELECT 1 FROM organization o WHERE o.id = d."organizationId") AND d."deletedAt" IS NULL`,
      count: 0,
    },
    {
      table: 'class_topic',
      description: 'Class topics with invalid class',
      query: `SELECT COUNT(*) as count FROM class_topic ct WHERE NOT EXISTS (SELECT 1 FROM class c WHERE c.id = ct."classId") AND ct."deletedAt" IS NULL`,
      count: 0,
    },
  ];

  for (const check of orphanChecks) {
    try {
      const result = await client.query(check.query);
      check.count = parseInt(result.rows[0].count);
      
      if (check.count > 0) {
        issues.push(`❌ ${check.description}: ${check.count} records`);
      }
    } catch (error) {
      console.log(`⚠️  Could not check ${check.description}: ${error.message}`);
    }
  }

  // Check for duplicate emails
  const duplicateEmailsResult = await client.query(`
    SELECT email, COUNT(*) as count
    FROM user_email
    WHERE email IS NOT NULL
    GROUP BY email
    HAVING COUNT(*) > 1
    ORDER BY COUNT(*) DESC
    LIMIT 5
  `);

  if (duplicateEmailsResult.rows.length > 0) {
    issues.push(`❌ Duplicate emails found: ${duplicateEmailsResult.rows.length} email addresses with multiple users`);
  }

  // Check for users without emails
  const usersWithoutEmailResult = await client.query(`
    SELECT COUNT(*) as count
    FROM "user" u
    LEFT JOIN user_email ue ON u."userEmailId" = ue.id
    WHERE ue.email IS NULL OR ue.email = ''
  `);

  if (parseInt(usersWithoutEmailResult.rows[0].count) > 0) {
    issues.push(`⚠️  Users without email: ${usersWithoutEmailResult.rows[0].count} users`);
  }

  // Display results
  if (issues.length === 0) {
    console.log('✅ No data integrity issues found');
  } else {
    console.log('Data Integrity Issues:');
    issues.forEach(issue => console.log(`  ${issue}`));
  }
}

async function analyzePerformance(client: Client): Promise<void> {
  console.log('\n⚡ PERFORMANCE ANALYSIS');
  console.log('-'.repeat(40));

  // Check for tables without primary keys
  const noPrimaryKeysResult = await client.query(`
    SELECT table_name
    FROM information_schema.tables t
    WHERE table_schema = 'public' 
    AND table_type = 'BASE TABLE'
    AND NOT EXISTS (
      SELECT 1 FROM information_schema.table_constraints tc
      WHERE tc.table_name = t.table_name 
      AND tc.table_schema = 'public'
      AND tc.constraint_type = 'PRIMARY KEY'
    )
  `);

  if (noPrimaryKeysResult.rows.length > 0) {
    console.log('⚠️  Tables without primary keys:');
    noPrimaryKeysResult.rows.forEach(row => {
      console.log(`  - ${row.table_name}`);
    });
  }

  // Check for large tables that might need indexing
  const largeTablesResult = await client.query(`
    SELECT 
      schemaname, relname as tablename,
      COALESCE(n_tup_ins - n_tup_del, 0) as row_count
    FROM pg_stat_user_tables 
    WHERE schemaname = 'public' 
    AND (n_tup_ins - n_tup_del) > 10000
    ORDER BY (n_tup_ins - n_tup_del) DESC
    LIMIT 5
  `);

  if (largeTablesResult.rows.length > 0) {
    console.log('\n📊 Large tables (>10k rows):');
    largeTablesResult.rows.forEach(row => {
      console.log(`  ${row.tablename}: ${row.row_count.toLocaleString()} rows`);
    });
  }

  // Check for unused indexes
  const unusedIndexesResult = await client.query(`
    SELECT 
      schemaname,
      relname as tablename,
      indexrelname as indexname,
      idx_tup_read,
      idx_tup_fetch
    FROM pg_stat_user_indexes 
    WHERE schemaname = 'public'
    AND idx_tup_read = 0 
    AND idx_tup_fetch = 0
    AND indexrelname NOT LIKE '%_pkey'
    LIMIT 10
  `);

  if (unusedIndexesResult.rows.length > 0) {
    console.log('\n⚠️  Potentially unused indexes:');
    unusedIndexesResult.rows.forEach(row => {
      console.log(`  ${row.tablename}.${row.indexname}`);
    });
  }
}

async function detectStaleData(client: Client): Promise<void> {
  console.log('\n🕰️  STALE DATA DETECTION');
  console.log('-'.repeat(40));

  // Old assignments not updated recently
  const staleAssignmentsResult = await client.query(`
    SELECT COUNT(*) as count
    FROM assignment 
    WHERE "updatedAt" < NOW() - INTERVAL '6 months'
    AND "deletedAt" IS NULL
    AND active = true
  `);

  if (parseInt(staleAssignmentsResult.rows[0].count) > 0) {
    console.log(`⚠️  Stale assignments (>6 months old): ${staleAssignmentsResult.rows[0].count}`);
  }

  // Inactive users with old data
  const inactiveUsersResult = await client.query(`
    SELECT COUNT(*) as count
    FROM "user" 
    WHERE active = false 
    AND "updatedAt" < NOW() - INTERVAL '1 year'
  `);

  if (parseInt(inactiveUsersResult.rows[0].count) > 0) {
    console.log(`⚠️  Inactive users (>1 year old): ${inactiveUsersResult.rows[0].count}`);
  }

  // Old unpublished documents
  const unpublishedDocsResult = await client.query(`
    SELECT COUNT(*) as count
    FROM document 
    WHERE published = false 
    AND "createdAt" < NOW() - INTERVAL '3 months'
    AND "deletedAt" IS NULL
  `);

  if (parseInt(unpublishedDocsResult.rows[0].count) > 0) {
    console.log(`⚠️  Old unpublished documents (>3 months): ${unpublishedDocsResult.rows[0].count}`);
  }

  // Completed assignments without feedback
  try {
    const noFeedbackResult = await client.query(`
      SELECT COUNT(*) as count
      FROM submission s
      WHERE s."feedbackDue" < NOW() - INTERVAL '1 week'
      AND s."deletedAt" IS NULL
      AND NOT EXISTS (
        SELECT 1 FROM submission s2 
        WHERE s2."assignmentId" = s."assignmentId" 
        AND s2."studentId" = s."studentId"
        AND s2."submissionTypeId" IN (SELECT id FROM submission_type WHERE "submissionType" = 'FEEDBACK')
      )
    `);

    if (parseInt(noFeedbackResult.rows[0].count) > 0) {
      console.log(`⚠️  Completed assignments missing feedback: ${noFeedbackResult.rows[0].count}`);
    }
  } catch (error) {
    console.log('⚠️  Could not check for assignments missing feedback');
  }
}

async function analyzeRecentActivity(client: Client): Promise<void> {
  console.log('\n📈 RECENT ACTIVITY (Last 7 days)');
  console.log('-'.repeat(40));

  // Recent submissions
  const recentSubmissionsResult = await client.query(`
    SELECT COUNT(*) as count
    FROM submission 
    WHERE "submissionAt" >= NOW() - INTERVAL '7 days'
    AND "deletedAt" IS NULL
  `);

  console.log(`New submissions: ${recentSubmissionsResult.rows[0].count}`);

  // Recent user registrations
  const recentUsersResult = await client.query(`
    SELECT COUNT(*) as count
    FROM "user"
    WHERE "createdAt" >= NOW() - INTERVAL '7 days'
  `);

  console.log(`New user registrations: ${recentUsersResult.rows[0].count}`);

  // Recent documents
  const recentDocsResult = await client.query(`
    SELECT COUNT(*) as count
    FROM document
    WHERE "createdAt" >= NOW() - INTERVAL '7 days'
    AND "deletedAt" IS NULL
  `);

  console.log(`New documents: ${recentDocsResult.rows[0].count}`);

  // Recent assignments
  const recentAssignmentsResult = await client.query(`
    SELECT COUNT(*) as count
    FROM assignment
    WHERE "createdAt" >= NOW() - INTERVAL '7 days'
    AND "deletedAt" IS NULL
  `);

  console.log(`New assignments: ${recentAssignmentsResult.rows[0].count}`);

  // Daily activity breakdown
  const dailyActivityResult = await client.query(`
    SELECT 
      DATE_TRUNC('day', "submissionAt") as activity_date,
      COUNT(*) as submissions
    FROM submission 
    WHERE "submissionAt" >= NOW() - INTERVAL '7 days'
    AND "deletedAt" IS NULL
    GROUP BY DATE_TRUNC('day', "submissionAt")
    ORDER BY activity_date DESC
  `);

  if (dailyActivityResult.rows.length > 0) {
    console.log('\nDaily submission activity:');
    dailyActivityResult.rows.forEach(row => {
      const date = new Date(row.activity_date).toLocaleDateString();
      console.log(`  ${date}: ${row.submissions} submissions`);
    });
  }
}

// Run the script
if (require.main === module) {
  debugDatabase()
    .then(() => {
      console.log('✅ Analysis completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Analysis failed:', error);
      process.exit(1);
    });
}

export { debugDatabase };
