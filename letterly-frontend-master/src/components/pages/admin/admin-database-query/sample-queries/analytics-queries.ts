import type { SampleQuery } from './index'
// Analytics & Reports Sample Queries
// Business intelligence and reporting queries

export const ANALYTICS_QUERIES: SampleQuery[] = [
  {
    name: 'Organization activity metrics',
    query: `SELECT 
              o."organizationName",
              COUNT(DISTINCT u.id) as users,
              COUNT(DISTINCT c.id) as classes,
              COUNT(DISTINCT a.id) as assignments,
              COUNT(DISTINCT d.id) as documents
            FROM "organization" o
            LEFT JOIN "user" u ON o.id = u."organizationId" AND u."deletedAt" IS NULL
            LEFT JOIN "class" c ON o.id = c."organizationId" AND c."deletedAt" IS NULL
            LEFT JOIN "assignment" a ON o.id = a."organizationId" AND a."deletedAt" IS NULL
            LEFT JOIN "document" d ON o.id = d."organizationId" AND d."deletedAt" IS NULL
            WHERE o."deletedAt" IS NULL
            GROUP BY o.id, o."organizationName"
            ORDER BY users DESC;`,
    description: 'Comprehensive organization activity metrics',
    category: 'analytics',
    tags: ['organizations', 'metrics', 'activity']
  },
  {
    name: 'User engagement dashboard',
    query: `SELECT 
              o."organizationName",
              COUNT(DISTINCT u.id) as total_users,
              COUNT(DISTINCT CASE WHEN u."active" = true THEN u.id END) as active_users,
              COUNT(DISTINCT c.id) as total_classes,
              COUNT(DISTINCT a.id) as total_assignments,
              COUNT(DISTINCT s.id) as total_submissions,
              ROUND(
                COUNT(DISTINCT s.id) * 100.0 / 
                NULLIF(COUNT(DISTINCT u.id), 0), 2
              ) as submission_rate
            FROM "organization" o
            LEFT JOIN "user" u ON o.id = u."organizationId" AND u."deletedAt" IS NULL
            LEFT JOIN "class" c ON o.id = c."organizationId" AND c."deletedAt" IS NULL
            LEFT JOIN "assignment" a ON o.id = a."organizationId" AND a."deletedAt" IS NULL
            LEFT JOIN "submission" s ON a.id = s."assignmentId" AND s."deletedAt" IS NULL
            WHERE o."deletedAt" IS NULL
            GROUP BY o.id, o."organizationName"
            ORDER BY submission_rate DESC;`,
    description: 'User engagement metrics by organization',
    category: 'analytics',
    tags: ['users', 'engagement', 'organizations']
  },
  {
    name: 'Monthly growth trends',
    query: `SELECT 
              DATE_TRUNC('month', created_at) as month,
              'Users' as metric_type,
              COUNT(*) as count
            FROM (
              SELECT "createdAt" as created_at FROM "user" WHERE "deletedAt" IS NULL
              UNION ALL
              SELECT "createdAt" as created_at FROM "organization" WHERE "deletedAt" IS NULL
              UNION ALL
              SELECT "createdAt" as created_at FROM "class" WHERE "deletedAt" IS NULL
              UNION ALL
              SELECT "createdAt" as created_at FROM "assignment" WHERE "deletedAt" IS NULL
            ) combined
            WHERE created_at >= NOW() - INTERVAL '12 months'
            GROUP BY DATE_TRUNC('month', created_at)
            ORDER BY month;`,
    description: 'Monthly growth trends across all entities',
    category: 'analytics',
    tags: ['growth', 'trends', 'monthly']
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
              ) as completion_rate,
              AVG(fg."feedbackGrade") as avg_grade
            FROM "assignment" a
            JOIN "assignment_type" at ON a."assignmentTypeId" = at.id
            LEFT JOIN "submission" s ON a.id = s."assignmentId" AND s."deletedAt" IS NULL
            LEFT JOIN "submission_status_type" sst ON s."submissionStatusTypeId" = sst.id
            LEFT JOIN "feedbackGrade" fg ON s.id = fg."submissionId"
            WHERE a."deletedAt" IS NULL
            GROUP BY a.id, a."assignmentName", at."assignmentType"
            HAVING COUNT(s.id) > 0
            ORDER BY completion_rate DESC;`,
    description: 'Assignment performance with completion rates and grades',
    category: 'analytics',
    tags: ['assignments', 'performance', 'grades']
  },
  {
    name: 'Class effectiveness metrics',
    query: `SELECT 
              c."className",
              o."organizationName",
              COUNT(DISTINCT scs."userId") as enrolled_students,
              COUNT(DISTINCT a.id) as total_assignments,
              COUNT(DISTINCT s.id) as total_submissions,
              ROUND(
                COUNT(DISTINCT s.id) * 100.0 / 
                NULLIF(COUNT(DISTINCT scs."userId") * COUNT(DISTINCT a.id), 0), 2
              ) as participation_rate
            FROM "class" c
            JOIN "organization" o ON c."organizationId" = o.id
            LEFT JOIN "studentClassStatus" scs ON c.id = scs."classId"
            LEFT JOIN "assignment" a ON c.id = a."classId" AND a."deletedAt" IS NULL
            LEFT JOIN "submission" s ON a.id = s."assignmentId" AND s."deletedAt" IS NULL
            WHERE c."deletedAt" IS NULL
            GROUP BY c.id, c."className", o."organizationName"
            HAVING COUNT(DISTINCT scs."userId") > 0
            ORDER BY participation_rate DESC;`,
    description: 'Class effectiveness and student participation rates',
    category: 'analytics',
    tags: ['classes', 'effectiveness', 'participation']
  },
  {
    name: 'Content creation trends',
    query: `SELECT 
              DATE_TRUNC('month', created_at) as month,
              'Assignments' as content_type,
              COUNT(*) as count
            FROM "assignment" 
            WHERE "deletedAt" IS NULL AND "createdAt" >= NOW() - INTERVAL '12 months'
            GROUP BY DATE_TRUNC('month', "createdAt")
            UNION ALL
            SELECT 
              DATE_TRUNC('month', "createdAt") as month,
              'Classes' as content_type,
              COUNT(*) as count
            FROM "class" 
            WHERE "deletedAt" IS NULL AND "createdAt" >= NOW() - INTERVAL '12 months'
            GROUP BY DATE_TRUNC('month', "createdAt")
            ORDER BY month, content_type;`,
    description: 'Content creation trends over time',
    category: 'analytics',
    tags: ['content', 'creation', 'trends']
  },
  {
    name: 'User retention analysis',
    query: `SELECT 
              o."organizationName",
              COUNT(DISTINCT u.id) as total_users,
              COUNT(DISTINCT CASE WHEN u."createdAt" >= NOW() - INTERVAL '30 days' THEN u.id END) as new_users_30d,
              COUNT(DISTINCT CASE WHEN u."lastLoginAt" >= NOW() - INTERVAL '30 days' THEN u.id END) as active_users_30d,
              ROUND(
                COUNT(DISTINCT CASE WHEN u."lastLoginAt" >= NOW() - INTERVAL '30 days' THEN u.id END) * 100.0 / 
                NULLIF(COUNT(DISTINCT u.id), 0), 2
              ) as retention_rate_30d
            FROM "organization" o
            LEFT JOIN "user" u ON o.id = u."organizationId" AND u."deletedAt" IS NULL
            WHERE o."deletedAt" IS NULL
            GROUP BY o.id, o."organizationName"
            HAVING COUNT(DISTINCT u.id) > 0
            ORDER BY retention_rate_30d DESC;`,
    description: 'User retention analysis by organization',
    category: 'analytics',
    tags: ['users', 'retention', 'organizations']
  },
  {
    name: 'System usage patterns',
    query: `SELECT 
              DATE_TRUNC('hour', "createdAt") as hour,
              COUNT(*) as activity_count
            FROM (
              SELECT "createdAt" FROM "user" WHERE "deletedAt" IS NULL
              UNION ALL
              SELECT "createdAt" FROM "assignment" WHERE "deletedAt" IS NULL
              UNION ALL
              SELECT "createdAt" FROM "submission" WHERE "deletedAt" IS NULL
            ) activity
            WHERE "createdAt" >= NOW() - INTERVAL '7 days'
            GROUP BY DATE_TRUNC('hour', "createdAt")
            ORDER BY hour;`,
    description: 'System usage patterns by hour of day',
    category: 'analytics',
    tags: ['usage', 'patterns', 'hourly']
  },
  {
    name: 'Feature adoption rates',
    query: `SELECT 
              'SSO Users' as feature,
              COUNT(CASE WHEN "cognitoUsername" LIKE 'Google_%' OR "cognitoUsername" LIKE 'Facebook_%' OR "cognitoUsername" LIKE 'Apple_%' THEN 1 END) as users,
              COUNT(*) as total_users,
              ROUND(
                COUNT(CASE WHEN "cognitoUsername" LIKE 'Google_%' OR "cognitoUsername" LIKE 'Facebook_%' OR "cognitoUsername" LIKE 'Apple_%' THEN 1 END) * 100.0 / 
                NULLIF(COUNT(*), 0), 2
              ) as adoption_rate
            FROM "user" 
            WHERE "deletedAt" IS NULL
            UNION ALL
            SELECT 
              'Email Verified' as feature,
              COUNT(CASE WHEN "emailPendingVerification" = false THEN 1 END) as users,
              COUNT(*) as total_users,
              ROUND(
                COUNT(CASE WHEN "emailPendingVerification" = false THEN 1 END) * 100.0 / 
                NULLIF(COUNT(*), 0), 2
              ) as adoption_rate
            FROM "user" 
            WHERE "deletedAt" IS NULL;`,
    description: 'Feature adoption rates across the platform',
    category: 'analytics',
    tags: ['features', 'adoption', 'rates']
  },
  {
    name: 'Platform health score',
    query: `SELECT 
              'Total Organizations' as metric,
              COUNT(*) as value
            FROM "organization" WHERE "deletedAt" IS NULL
            UNION ALL
            SELECT 
              'Active Organizations' as metric,
              COUNT(*) as value
            FROM "organization" WHERE "deletedAt" IS NULL AND "active" = true
            UNION ALL
            SELECT 
              'Total Users' as metric,
              COUNT(*) as value
            FROM "user" WHERE "deletedAt" IS NULL
            UNION ALL
            SELECT 
              'Active Users (30d)' as metric,
              COUNT(*) as value
            FROM "user" WHERE "deletedAt" IS NULL AND "lastLoginAt" >= NOW() - INTERVAL '30 days'
            UNION ALL
            SELECT 
              'Total Classes' as metric,
              COUNT(*) as value
            FROM "class" WHERE "deletedAt" IS NULL
            UNION ALL
            SELECT 
              'Active Classes' as metric,
              COUNT(*) as value
            FROM "class" WHERE "deletedAt" IS NULL AND "active" = true AND "closed" = false;`,
    description: 'Overall platform health metrics',
    category: 'analytics',
    tags: ['health', 'metrics', 'platform']
  }
] as const
