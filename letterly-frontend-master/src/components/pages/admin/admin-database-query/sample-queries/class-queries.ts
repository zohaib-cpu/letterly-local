import type { SampleQuery } from './index'
// Class Management Sample Queries
// Class management, enrollment, and course analytics

export const CLASS_QUERIES: SampleQuery[] = [
  {
    name: 'All classes',
    query: `SELECT 
              c.id,
              c."className",
              c."description",
              ct."classType",
              o."organizationName",
              c."startAt",
              c."endAt",
              c."active",
              c."closed",
              c."createdAt"
            FROM "class" c
            JOIN "class_type" ct ON c."classTypeId" = ct.id
            JOIN "organization" o ON c."organizationId" = o.id
            WHERE c."deletedAt" IS NULL
            ORDER BY c."createdAt" DESC
            LIMIT 50;`,
    description: 'Get all classes with basic information',
    category: 'classes',
    tags: ['classes', 'basic-info']
  },
  {
    name: 'Active classes',
    query: `SELECT 
              c."className",
              o."organizationName",
              c."startAt",
              c."endAt",
              c."duration"
            FROM "class" c
            JOIN "organization" o ON c."organizationId" = o.id
            WHERE c."deletedAt" IS NULL
              AND c."active" = true
              AND c."closed" = false
            ORDER BY c."startAt" DESC;`,
    description: 'Get currently active classes',
    category: 'classes',
    tags: ['classes', 'active']
  },
  {
    name: 'Classes by organization',
    query: `SELECT 
              o."organizationName",
              COUNT(*) as class_count,
              COUNT(CASE WHEN c."active" = true THEN 1 END) as active_classes
            FROM "class" c
            JOIN "organization" o ON c."organizationId" = o.id
            WHERE c."deletedAt" IS NULL
            GROUP BY o.id, o."organizationName"
            ORDER BY class_count DESC;`,
    description: 'Count classes per organization',
    category: 'classes',
    tags: ['classes', 'organizations', 'count']
  },
  {
    name: 'Class duration analysis',
    query: `SELECT 
              ct."classType",
              AVG(c."duration") as avg_duration_days,
              MIN(c."duration") as min_duration_days,
              MAX(c."duration") as max_duration_days,
              COUNT(*) as class_count
            FROM "class" c
            JOIN "class_type" ct ON c."classTypeId" = ct.id
            WHERE c."deletedAt" IS NULL
            GROUP BY ct."classType"
            ORDER BY avg_duration_days DESC;`,
    description: 'Analyze class durations by type',
    category: 'classes',
    tags: ['classes', 'duration', 'analysis']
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
  },
  {
    name: 'Recent classes',
    query: `SELECT 
              c."className",
              o."organizationName",
              c."startAt",
              c."endAt",
              c."createdAt"
            FROM "class" c
            JOIN "organization" o ON c."organizationId" = o.id
            WHERE c."deletedAt" IS NULL
              AND c."createdAt" >= NOW() - INTERVAL '30 days'
            ORDER BY c."createdAt" DESC;`,
    description: 'Get classes created in the last 30 days',
    category: 'classes',
    tags: ['classes', 'recent']
  },
  {
    name: 'Upcoming classes',
    query: `SELECT 
              c."className",
              o."organizationName",
              c."startAt",
              c."endAt",
              c."duration"
            FROM "class" c
            JOIN "organization" o ON c."organizationId" = o.id
            WHERE c."deletedAt" IS NULL
              AND c."startAt" > NOW()
              AND c."active" = true
            ORDER BY c."startAt" ASC;`,
    description: 'Get upcoming classes',
    category: 'classes',
    tags: ['classes', 'upcoming', 'future']
  },
  {
    name: 'Closed classes',
    query: `SELECT 
              c."className",
              o."organizationName",
              c."startAt",
              c."endAt",
              c."closedAt",
              c."duration"
            FROM "class" c
            JOIN "organization" o ON c."organizationId" = o.id
            WHERE c."deletedAt" IS NULL
              AND c."closed" = true
            ORDER BY c."closedAt" DESC;`,
    description: 'Get recently closed classes',
    category: 'classes',
    tags: ['classes', 'closed', 'completed']
  },
  {
    name: 'Class templates',
    query: `SELECT 
              c."className",
              o."organizationName",
              c."description",
              c."createdAt"
            FROM "class" c
            JOIN "organization" o ON c."organizationId" = o.id
            WHERE c."deletedAt" IS NULL
              AND c."isTemplate" = true
            ORDER BY c."createdAt" DESC;`,
    description: 'Get class templates',
    category: 'classes',
    tags: ['classes', 'templates']
  },
  {
    name: 'Classes with coaches',
    query: `SELECT 
              c."className",
              o."organizationName",
              u."firstName" || ' ' || u."lastName" as coach_name,
              c."startAt",
              c."endAt"
            FROM "class" c
            JOIN "organization" o ON c."organizationId" = o.id
            LEFT JOIN "user" u ON c."coachId" = u.id
            WHERE c."deletedAt" IS NULL
              AND c."active" = true
            ORDER BY c."startAt" DESC;`,
    description: 'Get classes with assigned coaches',
    category: 'classes',
    tags: ['classes', 'coaches', 'instructors']
  },
  {
    name: 'Class enrollment summary',
    query: `SELECT 
              c."className",
              o."organizationName",
              COUNT(DISTINCT scs."userId") as enrolled_students,
              COUNT(DISTINCT CASE WHEN scs."studentClassStatusTypeName" = 'Active' THEN scs."userId" END) as active_students
            FROM "class" c
            JOIN "organization" o ON c."organizationId" = o.id
            LEFT JOIN "studentClassStatus" scs ON c.id = scs."classId"
            WHERE c."deletedAt" IS NULL
            GROUP BY c.id, c."className", o."organizationName"
            ORDER BY enrolled_students DESC;`,
    description: 'Get class enrollment statistics',
    category: 'classes',
    tags: ['classes', 'enrollment', 'students']
  }
] as const
