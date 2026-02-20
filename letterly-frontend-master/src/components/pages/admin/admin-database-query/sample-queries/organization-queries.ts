import type { SampleQuery } from './index'
// Organization Management Sample Queries
// Organization management and configuration queries

export const ORGANIZATION_QUERIES: SampleQuery[] = [
  {
    name: 'All organizations',
    query: `SELECT 
              o.id,
              o."organizationName",
              o."organizationShortName",
              oc."organizationCategoryName",
              o."pointOfContactName",
              o."pointOfContactEmailAddress",
              o."active",
              o."createdAt"
            FROM "organization" o
            JOIN "organization_category" oc ON o."organizationCategoryId" = oc.id
            WHERE o."deletedAt" IS NULL
            ORDER BY o."createdAt" DESC;`,
    description: 'Get all organizations with basic information',
    category: 'organizations',
    tags: ['organizations', 'basic-info']
  },
  {
    name: 'Organization user counts',
    query: `SELECT 
              o."organizationName",
              COUNT(u.id) as user_count,
              COUNT(CASE WHEN u."active" = true THEN 1 END) as active_users
            FROM "organization" o
            LEFT JOIN "user" u ON o.id = u."organizationId" AND u."deletedAt" IS NULL
            WHERE o."deletedAt" IS NULL
            GROUP BY o.id, o."organizationName"
            ORDER BY user_count DESC;`,
    description: 'Count users per organization',
    category: 'organizations',
    tags: ['organizations', 'users', 'count']
  },
  {
    name: 'Organization activity',
    query: `SELECT 
              o."organizationName",
              COUNT(DISTINCT u.id) as total_users,
              COUNT(DISTINCT c.id) as total_classes,
              COUNT(DISTINCT a.id) as total_assignments
            FROM "organization" o
            LEFT JOIN "user" u ON o.id = u."organizationId" AND u."deletedAt" IS NULL
            LEFT JOIN "class" c ON o.id = c."organizationId" AND c."deletedAt" IS NULL
            LEFT JOIN "assignment" a ON o.id = a."organizationId" AND a."deletedAt" IS NULL
            WHERE o."deletedAt" IS NULL
            GROUP BY o.id, o."organizationName"
            ORDER BY total_users DESC;`,
    description: 'Get organization activity summary',
    category: 'organizations',
    tags: ['organizations', 'activity', 'summary']
  },
  {
    name: 'Organization configuration',
    query: `SELECT 
              o."organizationName",
              o."meetingPortal",
              o."allowPurchase",
              o."wordpressApiEnabled",
              o."videoMaxFileSize",
              o."documentMaxFileSize",
              o."active"
            FROM "organization" o
            WHERE o."deletedAt" IS NULL
            ORDER BY o."organizationName";`,
    description: 'Get organization configuration settings',
    category: 'organizations',
    tags: ['organizations', 'configuration', 'settings']
  },
  {
    name: 'Organizations by category',
    query: `SELECT 
              oc."organizationCategoryName",
              COUNT(*) as organization_count
            FROM "organization" o
            JOIN "organization_category" oc ON o."organizationCategoryId" = oc.id
            WHERE o."deletedAt" IS NULL
            GROUP BY oc."organizationCategoryName"
            ORDER BY organization_count DESC;`,
    description: 'Count organizations by category',
    category: 'organizations',
    tags: ['organizations', 'categories', 'count']
  },
  {
    name: 'Top performing organizations',
    query: `SELECT 
              o."organizationName",
              COUNT(DISTINCT u.id) as total_users,
              COUNT(DISTINCT c.id) as total_classes,
              COUNT(DISTINCT a.id) as total_assignments,
              COUNT(DISTINCT s.id) as total_submissions,
              ROUND(COUNT(DISTINCT s.id) * 100.0 / NULLIF(COUNT(DISTINCT u.id), 0), 2) as submissions_per_user
            FROM "organization" o
            LEFT JOIN "user" u ON o.id = u."organizationId" AND u."deletedAt" IS NULL
            LEFT JOIN "class" c ON o.id = c."organizationId" AND c."deletedAt" IS NULL
            LEFT JOIN "assignment" a ON o.id = a."organizationId" AND a."deletedAt" IS NULL
            LEFT JOIN "submission" s ON a.id = s."assignmentId" AND s."deletedAt" IS NULL
            WHERE o."deletedAt" IS NULL
            GROUP BY o.id, o."organizationName"
            HAVING COUNT(DISTINCT u.id) > 0
            ORDER BY submissions_per_user DESC;`,
    description: 'Rank organizations by engagement metrics',
    category: 'organizations',
    tags: ['organizations', 'performance', 'engagement']
  },
  {
    name: 'Organization growth over time',
    query: `SELECT 
              DATE_TRUNC('month', o."createdAt") as month,
              COUNT(*) as new_organizations
            FROM "organization" o
            WHERE o."deletedAt" IS NULL
              AND o."createdAt" >= NOW() - INTERVAL '12 months'
            GROUP BY DATE_TRUNC('month', o."createdAt")
            ORDER BY month;`,
    description: 'Monthly organization registration growth',
    category: 'organizations',
    tags: ['organizations', 'growth', 'monthly']
  },
  {
    name: 'Organization storage usage',
    query: `SELECT 
              o."organizationName",
              COUNT(d.id) as document_count,
              SUM(d."fileSize") as total_storage_bytes,
              pg_size_pretty(SUM(d."fileSize")) as total_storage_pretty
            FROM "organization" o
            LEFT JOIN "document" d ON o.id = d."organizationId" AND d."deletedAt" IS NULL
            WHERE o."deletedAt" IS NULL
            GROUP BY o.id, o."organizationName"
            ORDER BY total_storage_bytes DESC NULLS LAST;`,
    description: 'Storage usage by organization',
    category: 'organizations',
    tags: ['organizations', 'storage', 'documents']
  }
] as const
