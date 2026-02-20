import type { SampleQuery } from './index'
// Document Management Sample Queries
// Document management, storage, and file analytics

export const DOCUMENT_QUERIES: SampleQuery[] = [
  {
    name: 'Document storage summary',
    query: `SELECT 
              dt."documentTypeName",
              COUNT(*) as document_count,
              SUM(d."fileSize") as total_size_bytes,
              AVG(d."fileSize") as avg_size_bytes
            FROM "document" d
            JOIN "document_type" dt ON d."documentTypeId" = dt.id
            WHERE d."deletedAt" IS NULL
            GROUP BY dt."documentTypeName"
            ORDER BY document_count DESC;`,
    description: 'Summary of documents by type and size',
    category: 'documents',
    tags: ['documents', 'storage', 'summary']
  },
  {
    name: 'Recent documents',
    query: `SELECT 
              d."fileName",
              dt."documentTypeName",
              o."organizationName",
              d."fileSize",
              d."createdAt"
            FROM "document" d
            JOIN "document_type" dt ON d."documentTypeId" = dt.id
            JOIN "organization" o ON d."organizationId" = o.id
            WHERE d."deletedAt" IS NULL
              AND d."createdAt" >= NOW() - INTERVAL '7 days'
            ORDER BY d."createdAt" DESC;`,
    description: 'Get documents uploaded in the last 7 days',
    category: 'documents',
    tags: ['documents', 'recent', 'uploads']
  },
  {
    name: 'Large documents',
    query: `SELECT 
              d."fileName",
              dt."documentTypeName",
              o."organizationName",
              d."fileSize",
              pg_size_pretty(d."fileSize") as size_pretty
            FROM "document" d
            JOIN "document_type" dt ON d."documentTypeId" = dt.id
            JOIN "organization" o ON d."organizationId" = o.id
            WHERE d."deletedAt" IS NULL
              AND d."fileSize" > 10485760 -- 10MB
            ORDER BY d."fileSize" DESC
            LIMIT 20;`,
    description: 'Find large documents (>10MB)',
    category: 'documents',
    tags: ['documents', 'large-files', 'storage']
  },
  {
    name: 'Documents by organization',
    query: `SELECT 
              o."organizationName",
              COUNT(d.id) as document_count,
              SUM(d."fileSize") as total_storage_bytes,
              pg_size_pretty(SUM(d."fileSize")) as total_storage_pretty
            FROM "document" d
            JOIN "organization" o ON d."organizationId" = o.id
            WHERE d."deletedAt" IS NULL
            GROUP BY o.id, o."organizationName"
            ORDER BY document_count DESC;`,
    description: 'Document count and storage by organization',
    category: 'documents',
    tags: ['documents', 'organizations', 'storage']
  },
  {
    name: 'Document types breakdown',
    query: `SELECT 
              dt."documentTypeName",
              COUNT(*) as document_count,
              ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 2) as percentage
            FROM "document" d
            JOIN "document_type" dt ON d."documentTypeId" = dt.id
            WHERE d."deletedAt" IS NULL
            GROUP BY dt."documentTypeName"
            ORDER BY document_count DESC;`,
    description: 'Breakdown of documents by type with percentages',
    category: 'documents',
    tags: ['documents', 'types', 'breakdown']
  },
  {
    name: 'Document access permissions',
    query: `SELECT 
              d."fileName",
              dt."documentTypeName",
              o."organizationName",
              dap."accessPermissionTypeName",
              COUNT(*) as permission_count
            FROM "document" d
            JOIN "document_type" dt ON d."documentTypeId" = dt.id
            JOIN "organization" o ON d."organizationId" = o.id
            LEFT JOIN "documentAccessPermission" dap ON d.id = dap."documentId"
            WHERE d."deletedAt" IS NULL
            GROUP BY d.id, d."fileName", dt."documentTypeName", o."organizationName", dap."accessPermissionTypeName"
            ORDER BY permission_count DESC;`,
    description: 'Document access permissions summary',
    category: 'documents',
    tags: ['documents', 'permissions', 'access']
  },
  {
    name: 'Document links and shares',
    query: `SELECT 
              d."fileName",
              o."organizationName",
              COUNT(dl.id) as link_count,
              COUNT(CASE WHEN dl."isActive" = true THEN 1 END) as active_links
            FROM "document" d
            JOIN "organization" o ON d."organizationId" = o.id
            LEFT JOIN "documentLink" dl ON d.id = dl."documentId"
            WHERE d."deletedAt" IS NULL
            GROUP BY d.id, d."fileName", o."organizationName"
            ORDER BY link_count DESC;`,
    description: 'Document sharing and link statistics',
    category: 'documents',
    tags: ['documents', 'sharing', 'links']
  },
  {
    name: 'Document comments and likes',
    query: `SELECT 
              d."fileName",
              o."organizationName",
              COALESCE(dcs."commentCount", 0) as comment_count,
              COALESCE(dls."likeCount", 0) as like_count
            FROM "document" d
            JOIN "organization" o ON d."organizationId" = o.id
            LEFT JOIN "documentCommentSummary" dcs ON d.id = dcs."documentId"
            LEFT JOIN "documentLikeSummary" dls ON d.id = dls."documentId"
            WHERE d."deletedAt" IS NULL
            ORDER BY (COALESCE(dcs."commentCount", 0) + COALESCE(dls."likeCount", 0)) DESC;`,
    description: 'Document engagement metrics (comments and likes)',
    category: 'documents',
    tags: ['documents', 'engagement', 'comments', 'likes']
  },
  {
    name: 'Document tags analysis',
    query: `SELECT 
              dtt."documentTagTypeName",
              COUNT(dt.id) as tag_count,
              COUNT(DISTINCT d.id) as documents_with_tag
            FROM "documentTag" dt
            JOIN "documentTagType" dtt ON dt."documentTagTypeId" = dtt.id
            JOIN "document" d ON dt."documentId" = d.id
            WHERE d."deletedAt" IS NULL
            GROUP BY dtt."documentTagTypeName"
            ORDER BY tag_count DESC;`,
    description: 'Analysis of document tags usage',
    category: 'documents',
    tags: ['documents', 'tags', 'categorization']
  },
  {
    name: 'Storage usage trends',
    query: `SELECT 
              DATE_TRUNC('month', d."createdAt") as month,
              COUNT(*) as document_count,
              SUM(d."fileSize") as total_storage_bytes,
              pg_size_pretty(SUM(d."fileSize")) as total_storage_pretty
            FROM "document" d
            WHERE d."deletedAt" IS NULL
              AND d."createdAt" >= NOW() - INTERVAL '12 months'
            GROUP BY DATE_TRUNC('month', d."createdAt")
            ORDER BY month;`,
    description: 'Monthly storage usage trends',
    category: 'documents',
    tags: ['documents', 'storage', 'trends', 'monthly']
  }
] as const
