#!/usr/bin/env node

/* eslint-disable @typescript-eslint/no-var-requires */

/**
 * Rich Content Assignment Finder
 *
 * Searches for assignments with rich content (autosaveContent) for testing
 * highlighting functionality in the admin panel.
 *
 * Usage:
 *   node scripts/find-rich-content-assignments.js [options]
 *
 * Options:
 *   --limit <number>    Number of results to return (default: 10)
 *   --org <id>         Filter by organization ID
 *   --student <id>     Filter by student ID
 *   --type <type>      Filter by submission type (DRAFT/FEEDBACK)
 *   --recent           Only show submissions from last 30 days
 *   --detailed         Show detailed content preview
 */

const { Client } = require('pg');
const { config } = require('dotenv');

// Load environment variables
config({ path: '.env' });

// Database configuration
const dbConfig = {
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT),
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  ssl: process.env.NODE_ENV !== 'local' ? { rejectUnauthorized: false } : false,
};

// Command line argument parsing
const args = process.argv.slice(2);
const options = {
  limit: 10,
  orgId: null,
  studentId: null,
  submissionType: null,
  recent: false,
  detailed: false,
};

for (let i = 0; i < args.length; i++) {
  switch (args[i]) {
    case '--limit':
      options.limit = parseInt(args[++i]) || 10;
      break;
    case '--org':
      options.orgId = parseInt(args[++i]);
      break;
    case '--student':
      options.studentId = parseInt(args[++i]);
      break;
    case '--type':
      options.submissionType = args[++i]?.toUpperCase();
      break;
    case '--recent':
      options.recent = true;
      break;
    case '--detailed':
      options.detailed = true;
      break;
    case '--help':
      console.log(`
Rich Content Assignment Finder

Usage: node scripts/find-rich-content-assignments.js [options]

Options:
  --limit <number>    Number of results to return (default: 10)
  --org <id>         Filter by organization ID
  --student <id>     Filter by student ID
  --type <type>      Filter by submission type (DRAFT/FEEDBACK)
  --recent           Only show submissions from last 30 days
  --detailed         Show detailed content preview
  --help             Show this help message

Examples:
  node scripts/find-rich-content-assignments.js --limit 5 --recent
  node scripts/find-rich-content-assignments.js --org 123 --type FEEDBACK --detailed
      `);
      process.exit(0);
  }
}

/**
 * Truncates text for display
 */
function truncateText(text, maxLength = 100) {
  if (!text) return '';
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
}

/**
 * Formats JSON content for display
 */
function formatContent(content) {
  if (!content) return 'No content';

  try {
    if (typeof content === 'string') {
      return truncateText(content, 150);
    }

    if (typeof content === 'object') {
      // Handle Slate.js editor content structure
      if (Array.isArray(content)) {
        const textContent = content
          .map((node) => extractTextFromSlateNode(node))
          .filter(Boolean)
          .join(' ');
        return truncateText(textContent, 150);
      }

      return truncateText(JSON.stringify(content, null, 2), 150);
    }

    return truncateText(String(content), 150);
  } catch (error) {
    return 'Invalid JSON content';
  }
}

/**
 * Extracts text from Slate.js node structure
 */
function extractTextFromSlateNode(node) {
  if (typeof node === 'string') return node;
  if (!node) return '';

  if (node.text) return node.text;
  if (node.children && Array.isArray(node.children)) {
    return node.children.map(extractTextFromSlateNode).join('');
  }

  return '';
}

/**
 * Analyzes autosave content structure
 */
function analyzeContent(content) {
  if (!content) return { type: 'none', hasHighlights: false, nodeCount: 0 };

  try {
    const parsed = typeof content === 'string' ? JSON.parse(content) : content;

    if (Array.isArray(parsed)) {
      const hasHighlights =
        JSON.stringify(parsed).includes('highlight') ||
        JSON.stringify(parsed).includes('comment') ||
        JSON.stringify(parsed).includes('mark');

      return {
        type: 'slate-nodes',
        hasHighlights,
        nodeCount: parsed.length,
        structure: 'Array of Slate.js nodes',
      };
    }

    if (typeof parsed === 'object') {
      const hasHighlights =
        JSON.stringify(parsed).includes('highlight') ||
        JSON.stringify(parsed).includes('comment') ||
        JSON.stringify(parsed).includes('mark');

      return {
        type: 'object',
        hasHighlights,
        nodeCount: Object.keys(parsed).length,
        structure: 'JSON object',
      };
    }

    return { type: 'string', hasHighlights: false, nodeCount: 1 };
  } catch (error) {
    return {
      type: 'invalid',
      hasHighlights: false,
      nodeCount: 0,
      error: error.message,
    };
  }
}

/**
 * Main function to search for rich content assignments
 */
async function findRichContentAssignments() {
  const client = new Client(dbConfig);

  try {
    console.log('🔍 Connecting to database...\n');
    await client.connect();

    // Build the query
    let query = `
      SELECT 
        s.id as submission_id,
        s."submissionAt",
        s."autosaveContent",
        s.closed,
        s.plagiarized,
        s."feedbackComplete",
        a.id as assignment_id,
        a."assignmentName",
        a."assignmentInstructions",
        st."submissionTypeName",
        stu."firstName" as student_first_name,
        stu."lastName" as student_last_name,
        stu.id as student_id,
        o.id as org_id,
        o."organizationName"
      FROM submission s
      INNER JOIN assignment a ON s."assignmentId" = a.id
      INNER JOIN submission_type st ON s."submissionTypeId" = st.id
      INNER JOIN "user" stu ON s."studentId" = stu.id
      INNER JOIN organization o ON s."organizationId" = o.id
      WHERE s."deletedAt" IS NULL 
        AND s."autosaveContent" IS NOT NULL
        AND s."autosaveContent" != '{}'::jsonb
    `;

    const params = [];
    let paramIndex = 1;

    // Add filters
    if (options.orgId) {
      query += ` AND o.id = $${paramIndex++}`;
      params.push(options.orgId);
    }

    if (options.studentId) {
      query += ` AND stu.id = $${paramIndex++}`;
      params.push(options.studentId);
    }

    if (options.submissionType) {
      query += ` AND UPPER(st."submissionTypeName") LIKE $${paramIndex++}`;
      params.push(`%${options.submissionType}%`);
    }

    if (options.recent) {
      query += ` AND s."submissionAt" >= NOW() - INTERVAL '30 days'`;
    }

    // Order and limit
    query += ` ORDER BY s."submissionAt" DESC LIMIT $${paramIndex}`;
    params.push(options.limit);

    console.log('📊 Searching for submissions with rich content...\n');

    const result = await client.query(query, params);

    if (result.rows.length === 0) {
      console.log('❌ No submissions with rich content found.');
      console.log(
        '\n💡 Try adjusting your filters or check if autosaveContent exists in your database.',
      );
      return;
    }

    console.log(
      `✅ Found ${result.rows.length} submission(s) with rich content:\n`,
    );
    console.log('='.repeat(120));

    result.rows.forEach((row, index) => {
      const contentAnalysis = analyzeContent(row.autosaveContent);
      const submissionType = row.submissionTypeName;
      const isDraft = submissionType?.toUpperCase().includes('DRAFT');
      const isFeedback = submissionType?.toUpperCase().includes('FEEDBACK');

      console.log(`\n${index + 1}. Submission ID: ${row.submission_id}`);
      console.log(
        `   Assignment: "${row.assignmentName}" (ID: ${row.assignment_id})`,
      );
      console.log(
        `   Student: ${row.student_first_name} ${row.student_last_name} (ID: ${row.student_id})`,
      );
      console.log(
        `   Organization: ${row.organizationName} (ID: ${row.org_id})`,
      );
      console.log(
        `   Type: ${submissionType} ${isDraft ? '📝' : ''}${isFeedback ? '💬' : ''}`,
      );
      console.log(
        `   Submitted: ${new Date(row.submissionAt).toLocaleString()}`,
      );
      console.log(
        `   Status: ${row.closed ? '🔒 Closed' : '🔓 Open'} | ${row.plagiarized ? '⚠️ Flagged' : '✅ Clean'} | ${row.feedbackComplete ? '💯 Feedback Complete' : '⏳ Pending'}`,
      );

      // Content analysis
      console.log(
        `   Rich Content: ${contentAnalysis.hasHighlights ? '🎨 Has Highlights/Comments' : '📄 Plain Content'}`,
      );
      console.log(
        `   Structure: ${contentAnalysis.structure} (${contentAnalysis.nodeCount} ${contentAnalysis.type === 'slate-nodes' ? 'nodes' : 'items'})`,
      );

      if (options.detailed) {
        console.log(
          `   Content Preview: "${formatContent(row.autosaveContent)}"`,
        );
        console.log(
          `   Assignment Instructions: "${truncateText(row.assignmentInstructions, 100)}"`,
        );
      }

      // Test URLs for admin panel - Updated for new overview page route
      console.log(
        `   🔗 Test URL: http://localhost:3000/${row.organizationName.toLowerCase()}/admin/assignments/overview?assignment=${row.assignment_id}&student=${row.student_id}`,
      );

      if (index < result.rows.length - 1) {
        console.log('-'.repeat(120));
      }
    });

    console.log('\n' + '='.repeat(120));
    console.log('\n📈 Summary:');

    // Summary statistics
    const totalDrafts = result.rows.filter((r) =>
      r.submissionTypeName?.toUpperCase().includes('DRAFT'),
    ).length;
    const totalFeedback = result.rows.filter((r) =>
      r.submissionTypeName?.toUpperCase().includes('FEEDBACK'),
    ).length;
    const withHighlights = result.rows.filter(
      (r) => analyzeContent(r.autosaveContent).hasHighlights,
    ).length;
    const closedSubmissions = result.rows.filter((r) => r.closed).length;
    const plagiarizedSubmissions = result.rows.filter(
      (r) => r.plagiarized,
    ).length;

    console.log(`   • Total submissions: ${result.rows.length}`);
    console.log(`   • Draft submissions: ${totalDrafts}`);
    console.log(`   • Feedback submissions: ${totalFeedback}`);
    console.log(`   • With highlights/comments: ${withHighlights}`);
    console.log(`   • Closed submissions: ${closedSubmissions}`);
    console.log(`   • Plagiarized submissions: ${plagiarizedSubmissions}`);

    console.log('\n💡 Tips:');
    console.log(
      '   • Use submissions with highlights/comments to test enhanced view functionality',
    );
    console.log(
      '   • Test both draft and feedback submissions to verify different user experiences',
    );
    console.log(
      '   • Check closed vs open submissions for different admin scenarios',
    );
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.code) {
      console.error(`   Error code: ${error.code}`);
    }
  } finally {
    await client.end();
  }
}

// Validate database configuration
function validateConfig() {
  const required = [
    'DATABASE_HOST',
    'DATABASE_PORT',
    'DATABASE_USER',
    'DATABASE_PASSWORD',
    'DATABASE_NAME',
  ];
  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    console.error('❌ Missing required environment variables:');
    missing.forEach((key) => console.error(`   • ${key}`));
    console.error(
      '\n💡 Make sure your .env file exists and contains all required database settings.',
    );
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  console.log('🔍 Rich Content Assignment Finder');
  console.log('==================================\n');

  validateConfig();
  findRichContentAssignments()
    .then(() => {
      console.log('\n✅ Search completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Script failed:', error.message);
      process.exit(1);
    });
}

module.exports = { findRichContentAssignments };
