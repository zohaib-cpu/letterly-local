const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env file
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

// Database configuration
const dbConfig = {
  host: process.env.DATABASE_HOST || 'localhost',
  port: process.env.DATABASE_PORT || 5432,
  database: process.env.DATABASE_NAME || 'letterly',
  user: process.env.DATABASE_USER || 'postgres',
  password: process.env.DATABASE_PASSWORD || 'postgres',
  ssl: process.env.SSL_MODE === 'require' ? { rejectUnauthorized: false } : false,
};

// Sample queries data structure
const sampleQueries = {
  database: [
    {
      name: 'Database version',
      query: 'SELECT version();',
      description: 'Get PostgreSQL version information',
      category: 'database',
      tags: ['database', 'version', 'info']
    },
    {
      name: 'Database size',
      query: 'SELECT pg_size_pretty(pg_database_size(current_database())) as database_size;',
      description: 'Get current database size',
      category: 'database',
      tags: ['database', 'size', 'info']
    },
    {
      name: 'Table count',
      query: `SELECT COUNT(*) as table_count 
              FROM information_schema.tables 
              WHERE table_schema = 'public';`,
      description: 'Count all tables in public schema',
      category: 'database',
      tags: ['database', 'tables', 'count']
    },
    {
      name: 'All tables',
      query: `SELECT table_name, table_type 
              FROM information_schema.tables 
              WHERE table_schema = 'public' 
              ORDER BY table_name;`,
      description: 'List all tables in public schema',
      category: 'database',
      tags: ['database', 'tables', 'list']
    }
  ],
  users: [
    {
      name: 'All users',
      query: `SELECT 
                u.id,
                u."firstName",
                u."lastName",
                ue.email,
                u."userTypeId",
                u."organizationId",
                u."createdAt"
              FROM "user" u
              LEFT JOIN "user_email" ue ON u."userEmailId" = ue.id
              WHERE u."deletedAt" IS NULL
              ORDER BY u."createdAt" DESC
              LIMIT 50;`,
      description: 'Get all active users with basic info',
      category: 'users',
      tags: ['users', 'list', 'basic']
    },
    {
      name: 'Users by type',
      query: `SELECT 
                ut."userType",
                COUNT(*) as user_count
              FROM "user" u
              JOIN "user_type" ut ON u."userTypeId" = ut.id
              WHERE u."deletedAt" IS NULL
              GROUP BY ut."userType"
              ORDER BY user_count DESC;`,
      description: 'Count users by type (Student, Administrator, etc.)',
      category: 'users',
      tags: ['users', 'types', 'count']
    },
    {
      name: 'Recent user registrations',
      query: `SELECT 
                u."firstName",
                u."lastName",
                ue.email,
                u."createdAt"
              FROM "user" u
              LEFT JOIN "user_email" ue ON u."userEmailId" = ue.id
              WHERE u."deletedAt" IS NULL
              ORDER BY u."createdAt" DESC
              LIMIT 20;`,
      description: 'Get recently registered users',
      category: 'users',
      tags: ['users', 'recent', 'registrations']
    }
  ],
  organizations: [
    {
      name: 'All organizations',
      query: `SELECT 
                o.id,
                o."organizationName",
                o."organizationCategoryId",
                oc."organizationCategoryName",
                o."createdAt"
              FROM "organization" o
              LEFT JOIN "organization_category" oc ON o."organizationCategoryId" = oc.id
              WHERE o."deletedAt" IS NULL
              ORDER BY o."createdAt" DESC
              LIMIT 50;`,
      description: 'Get all organizations with category info',
      category: 'organizations',
      tags: ['organizations', 'list', 'categories']
    },
    {
      name: 'Organizations by category',
      query: `SELECT 
                oc."organizationCategoryName",
                COUNT(*) as org_count
              FROM "organization" o
              JOIN "organization_category" oc ON o."organizationCategoryId" = oc.id
              WHERE o."deletedAt" IS NULL
              GROUP BY oc."organizationCategoryName"
              ORDER BY org_count DESC;`,
      description: 'Count organizations by category',
      category: 'organizations',
      tags: ['organizations', 'categories', 'count']
    }
  ],
  assignments: [
    {
      name: 'All assignments',
      query: `SELECT 
                a.id,
                a."assignmentName",
                a."assignmentDescription",
                at."assignmentType",
                ac."assignmentType",
                rdl."description",
                a."dueDate",
                a."active",
                a."draft",
                a."createdAt"
              FROM "assignment" a
              JOIN "assignment_type" at ON a."assignmentTypeId" = at.id
              JOIN "assignment_classification" ac ON a."assignmentClassificationId" = ac.id
              JOIN "reading_difficulty_level" rdl ON a."readingDifficultyLevelId" = rdl.id
              WHERE a."deletedAt" IS NULL
              ORDER BY a."createdAt" DESC
              LIMIT 50;`,
      description: 'Get all assignments with related info',
      category: 'assignments',
      tags: ['assignments', 'list', 'details']
    },
    {
      name: 'Active assignments',
      query: `SELECT 
                a.id,
                a."assignmentName",
                a."dueDate",
                a."createdAt"
              FROM "assignment" a
              WHERE a."deletedAt" IS NULL 
                AND a."active" = true
              ORDER BY a."dueDate" ASC;`,
      description: 'Get only active assignments',
      category: 'assignments',
      tags: ['assignments', 'active', 'due-dates']
    },
    {
      name: 'Assignments by difficulty',
      query: `SELECT 
                rdl."description",
                COUNT(*) as assignment_count,
                AVG(a."essayWordLimitMax") as avg_word_limit
              FROM "assignment" a
              JOIN "reading_difficulty_level" rdl ON a."readingDifficultyLevelId" = rdl.id
              WHERE a."deletedAt" IS NULL
              GROUP BY rdl."description"
              ORDER BY assignment_count DESC;`,
      description: 'Assignments grouped by reading difficulty level',
      category: 'assignments',
      tags: ['assignments', 'difficulty', 'levels']
    }
  ],
  classes: [
    {
      name: 'All classes',
      query: `SELECT 
                c.id,
                c."className",
                c.description,
                ct."classType",
                c."createdAt"
              FROM "class" c
              JOIN "class_type" ct ON c."classTypeId" = ct.id
              WHERE c."deletedAt" IS NULL
              ORDER BY c."createdAt" DESC
              LIMIT 50;`,
      description: 'Get all classes with type info',
      category: 'classes',
      tags: ['classes', 'list', 'types']
    },
    {
      name: 'Classes by type',
      query: `SELECT 
                ct."classType",
                COUNT(*) as class_count
              FROM "class" c
              JOIN "class_type" ct ON c."classTypeId" = ct.id
              WHERE c."deletedAt" IS NULL
              GROUP BY ct."classType"
              ORDER BY class_count DESC;`,
      description: 'Count classes by type',
      category: 'classes',
      tags: ['classes', 'types', 'count']
    }
  ],
  documents: [
    {
      name: 'All documents',
      query: `SELECT 
                d.id,
                d.title,
                d."documentTypeId",
                dt."documentTypeName",
                d."createdAt"
              FROM "document" d
              LEFT JOIN "document_type" dt ON d."documentTypeId" = dt.id
              WHERE d."deletedAt" IS NULL
              ORDER BY d."createdAt" DESC
              LIMIT 50;`,
      description: 'Get all documents with type info',
      category: 'documents',
      tags: ['documents', 'list', 'types']
    },
    {
      name: 'Documents by type',
      query: `SELECT 
                dt."documentTypeName",
                COUNT(*) as doc_count
              FROM "document" d
              JOIN "document_type" dt ON d."documentTypeId" = dt.id
              WHERE d."deletedAt" IS NULL
              GROUP BY dt."documentTypeName"
              ORDER BY doc_count DESC;`,
      description: 'Count documents by type',
      category: 'documents',
      tags: ['documents', 'types', 'count']
    }
  ],
  analytics: [
    {
      name: 'User activity summary',
      query: `SELECT 
                DATE(u."createdAt") as date,
                COUNT(*) as new_users
              FROM "user" u
              WHERE u."deletedAt" IS NULL
              GROUP BY DATE(u."createdAt")
              ORDER BY date DESC
              LIMIT 30;`,
      description: 'Daily user registration count for last 30 days',
      category: 'analytics',
      tags: ['users', 'activity', 'daily']
    },
    {
      name: 'Assignment performance analysis',
      query: `SELECT 
                a."assignmentName",
                at."assignmentType",
                COUNT(s.id) as total_submissions,
                COUNT(CASE WHEN sst."submissionStatusTypeName" = 'Submitted' THEN 1 END) as completed_submissions,
                ROUND(
                  COUNT(CASE WHEN sst."submissionStatusTypeName" = 'Submitted' THEN 1 END) * 100.0 / 
                  NULLIF(COUNT(s.id), 0), 2
                ) as completion_rate
              FROM "assignment" a
              JOIN "assignment_type" at ON a."assignmentTypeId" = at.id
              LEFT JOIN "submission" s ON a.id = s."assignmentId" AND s."deletedAt" IS NULL
              LEFT JOIN "submission_status_type" sst ON s."submissionStatusTypeId" = sst.id
              LEFT JOIN "feedback_grade" fg ON s.id = fg."submissionId"
              WHERE a."deletedAt" IS NULL
              GROUP BY a.id, a."assignmentName", at."assignmentType"
              HAVING COUNT(s.id) > 0
              ORDER BY completion_rate DESC;`,
      description: 'Assignment performance with completion rates and grades',
      category: 'analytics',
      tags: ['assignments', 'performance', 'grades']
    }
  ],
  system: [
    {
      name: 'System health check',
      query: `SELECT 
                'Database' as component,
                'Connected' as status,
                NOW() as timestamp;`,
      description: 'Basic system health check',
      category: 'system',
      tags: ['system', 'health', 'status']
    },
    {
      name: 'Table row counts',
      query: `SELECT 
                schemaname,
                relname as tablename,
                n_tup_ins as inserts,
                n_tup_upd as updates,
                n_tup_del as deletes
              FROM pg_stat_user_tables
              ORDER BY n_tup_ins DESC;`,
      description: 'Table statistics and row counts',
      category: 'system',
      tags: ['system', 'tables', 'statistics']
    }
  ]
};

// Flatten all queries into a single array
const allQueries = Object.values(sampleQueries).flat();

// Test results storage
const testResults = {
  passed: 0,
  failed: 0,
  errors: []
};

// Function to execute a single query
async function testQuery(client, query, queryName) {
  try {
    console.log(`\n🧪 Testing: ${queryName}`);
    console.log(`📝 Query: ${query.query.substring(0, 100)}${query.query.length > 100 ? '...' : ''}`);
    
    const startTime = Date.now();
    const result = await client.query(query.query);
    const executionTime = Date.now() - startTime;
    
    console.log(`✅ PASSED - ${result.rows.length} rows returned in ${executionTime}ms`);
    testResults.passed++;
    
    return {
      success: true,
      queryName,
      rowCount: result.rows.length,
      executionTime,
      error: null
    };
  } catch (error) {
    console.log(`❌ FAILED - ${error.message}`);
    testResults.failed++;
    testResults.errors.push({
      queryName,
      error: error.message,
      query: query.query
    });
    
    return {
      success: false,
      queryName,
      rowCount: 0,
      executionTime: 0,
      error: error.message
    };
  }
}

// Main test function
async function runTests() {
  console.log('🚀 Starting Sample Query Tests');
  console.log('================================');
  
  const client = new Client(dbConfig);
  
  try {
    // Connect to database
    console.log('🔌 Connecting to database...');
    await client.connect();
    console.log('✅ Connected successfully!');
    
    // Test each query
    console.log(`\n📊 Testing ${allQueries.length} sample queries...`);
    
    for (const query of allQueries) {
      await testQuery(client, query, query.name);
    }
    
    // Print summary
    console.log('\n📈 TEST SUMMARY');
    console.log('================');
    console.log(`✅ Passed: ${testResults.passed}`);
    console.log(`❌ Failed: ${testResults.failed}`);
    console.log(`📊 Total: ${allQueries.length}`);
    console.log(`🎯 Success Rate: ${((testResults.passed / allQueries.length) * 100).toFixed(1)}%`);
    
    // Print failed queries
    if (testResults.errors.length > 0) {
      console.log('\n❌ FAILED QUERIES');
      console.log('==================');
      testResults.errors.forEach((error, index) => {
        console.log(`\n${index + 1}. ${error.queryName}`);
        console.log(`   Error: ${error.error}`);
        console.log(`   Query: ${error.query.substring(0, 200)}${error.query.length > 200 ? '...' : ''}`);
      });
    }
    
    // Save results to file
    const resultsFile = path.join(__dirname, 'test-results.json');
    fs.writeFileSync(resultsFile, JSON.stringify({
      timestamp: new Date().toISOString(),
      summary: {
        total: allQueries.length,
        passed: testResults.passed,
        failed: testResults.failed,
        successRate: ((testResults.passed / allQueries.length) * 100).toFixed(1)
      },
      errors: testResults.errors
    }, null, 2));
    
    console.log(`\n💾 Results saved to: ${resultsFile}`);
    
  } catch (error) {
    console.error('💥 Test execution failed:', error.message);
    process.exit(1);
  } finally {
    await client.end();
    console.log('\n🔌 Database connection closed');
  }
}

// Run the tests
runTests().catch(console.error);
