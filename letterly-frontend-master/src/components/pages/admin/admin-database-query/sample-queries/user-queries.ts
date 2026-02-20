import type { SampleQuery } from './index'
// User Management Sample Queries
// User management, registration, and authentication queries

export const USER_QUERIES: SampleQuery[] = [
  {
    name: 'All users with basic info',
    query: `SELECT 
              u.id,
              u."firstName",
              u."lastName",
              u."fullUserName",
              ue.email,
              ut."userType",
              o."organizationName",
              u."createdAt"
            FROM "user" u
            JOIN "userEmail" ue ON u."userEmailId" = ue.id
            JOIN "user_type" ut ON u."userTypeId" = ut.id
            JOIN "organization" o ON u."organizationId" = o.id
            WHERE u."deletedAt" IS NULL
            ORDER BY u."createdAt" DESC
            LIMIT 50;`,
    description: 'Get basic information for all users',
    category: 'users',
    tags: ['users', 'basic-info']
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
              o."organizationName",
              u."createdAt"
            FROM "user" u
            JOIN "userEmail" ue ON u."userEmailId" = ue.id
            JOIN "organization" o ON u."organizationId" = o.id
            WHERE u."deletedAt" IS NULL
              AND u."createdAt" >= NOW() - INTERVAL '7 days'
            ORDER BY u."createdAt" DESC;`,
    description: 'Get users registered in the last 7 days',
    category: 'users',
    tags: ['users', 'recent', 'registration']
  },
  {
    name: 'Users by organization',
    query: `SELECT 
              o."organizationName",
              COUNT(*) as user_count
            FROM "user" u
            JOIN "organization" o ON u."organizationId" = o.id
            WHERE u."deletedAt" IS NULL
            GROUP BY o."organizationName"
            ORDER BY user_count DESC;`,
    description: 'Count users by organization',
    category: 'users',
    tags: ['users', 'organizations', 'count']
  },
  {
    name: 'SSO vs regular users',
    query: `SELECT 
              CASE 
                WHEN u."cognitoUsername" LIKE 'Google_%' THEN 'Google'
                WHEN u."cognitoUsername" LIKE 'Facebook_%' THEN 'Facebook'
                WHEN u."cognitoUsername" LIKE 'Apple_%' THEN 'Apple'
                ELSE 'Regular'
              END as auth_type,
              COUNT(*) as user_count
            FROM "user" u
            WHERE u."deletedAt" IS NULL
            GROUP BY auth_type
            ORDER BY user_count DESC;`,
    description: 'Breakdown of users by authentication method',
    category: 'users',
    tags: ['users', 'authentication', 'sso']
  },
  {
    name: 'Inactive users',
    query: `SELECT 
              u."firstName",
              u."lastName",
              ue.email,
              o."organizationName",
              u."lastLoginAt"
            FROM "user" u
            JOIN "userEmail" ue ON u."userEmailId" = ue.id
            JOIN "organization" o ON u."organizationId" = o.id
            WHERE u."deletedAt" IS NULL
              AND (u."lastLoginAt" IS NULL OR u."lastLoginAt" < NOW() - INTERVAL '30 days')
            ORDER BY u."lastLoginAt" DESC NULLS LAST;`,
    description: "Find users who haven't logged in recently",
    category: 'users',
    tags: ['users', 'inactive', 'login']
  },
  {
    name: 'User growth over time',
    query: `SELECT 
              DATE_TRUNC('month', u."createdAt") as month,
              COUNT(*) as new_users
            FROM "user" u
            WHERE u."deletedAt" IS NULL
              AND u."createdAt" >= NOW() - INTERVAL '12 months'
            GROUP BY DATE_TRUNC('month', u."createdAt")
            ORDER BY month;`,
    description: 'Monthly user registration growth',
    category: 'users',
    tags: ['users', 'growth', 'monthly']
  },
  {
    name: 'Users with missing email verification',
    query: `SELECT 
              u."firstName",
              u."lastName",
              ue.email,
              o."organizationName",
              u."emailPendingVerification",
              u."createdAt"
            FROM "user" u
            JOIN "userEmail" ue ON u."userEmailId" = ue.id
            JOIN "organization" o ON u."organizationId" = o.id
            WHERE u."deletedAt" IS NULL
              AND u."emailPendingVerification" = true
            ORDER BY u."createdAt" DESC;`,
    description: 'Find users with pending email verification',
    category: 'users',
    tags: ['users', 'verification', 'email']
  },
  {
    name: 'Users by age group',
    query: `SELECT 
              CASE 
                WHEN u.age < 18 THEN 'Under 18'
                WHEN u.age BETWEEN 18 AND 25 THEN '18-25'
                WHEN u.age BETWEEN 26 AND 35 THEN '26-35'
                WHEN u.age BETWEEN 36 AND 50 THEN '36-50'
                WHEN u.age > 50 THEN 'Over 50'
                ELSE 'Unknown'
              END as age_group,
              COUNT(*) as user_count
            FROM "user" u
            WHERE u."deletedAt" IS NULL
              AND u.age IS NOT NULL
            GROUP BY age_group
            ORDER BY user_count DESC;`,
    description: 'Breakdown of users by age groups',
    category: 'users',
    tags: ['users', 'age', 'demographics']
  },
  {
    name: 'User activity summary',
    query: `SELECT 
              o."organizationName",
              COUNT(DISTINCT u.id) as total_users,
              COUNT(DISTINCT CASE WHEN u."active" = true THEN u.id END) as active_users,
              COUNT(DISTINCT CASE WHEN u."isFirstLogin" = true THEN u.id END) as new_users,
              ROUND(
                COUNT(DISTINCT CASE WHEN u."active" = true THEN u.id END) * 100.0 / 
                NULLIF(COUNT(DISTINCT u.id), 0), 2
              ) as active_percentage
            FROM "user" u
            JOIN "organization" o ON u."organizationId" = o.id
            WHERE u."deletedAt" IS NULL
            GROUP BY o.id, o."organizationName"
            ORDER BY total_users DESC;`,
    description: 'User activity summary by organization',
    category: 'users',
    tags: ['users', 'activity', 'organizations']
  }
] as const
