import type { SampleQuery } from './index'
// Assignment Management Sample Queries
// Assignment creation, management, and analytics queries

export const ASSIGNMENT_QUERIES: SampleQuery[] = [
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
    description: 'Get all assignments with basic information',
    category: 'assignments',
    tags: ['assignments', 'basic-info']
  },
  {
    name: 'Assignments by type',
    query: `SELECT 
              at."assignmentType",
              COUNT(*) as assignment_count
            FROM "assignment" a
            JOIN "assignment_type" at ON a."assignmentTypeId" = at.id
            WHERE a."deletedAt" IS NULL
            GROUP BY at."assignmentTypeName"
            ORDER BY assignment_count DESC;`,
    description: 'Count assignments by type',
    category: 'assignments',
    tags: ['assignments', 'types', 'count']
  },
  {
    name: 'Recent assignments',
    query: `SELECT 
              a."assignmentName",
              at."assignmentType",
              a."dueDate",
              a."createdAt"
            FROM "assignment" a
            JOIN "assignment_type" at ON a."assignmentTypeId" = at.id
            WHERE a."deletedAt" IS NULL
              AND a."createdAt" >= NOW() - INTERVAL '30 days'
            ORDER BY a."createdAt" DESC;`,
    description: 'Get assignments created in the last 30 days',
    category: 'assignments',
    tags: ['assignments', 'recent']
  },
  {
    name: 'Assignment submissions count',
    query: `SELECT 
              a."assignmentName",
              COUNT(s.id) as submission_count,
              COUNT(CASE WHEN sst."submissionStatusTypeName" = 'Submitted' THEN 1 END) as submitted_count
            FROM "assignment" a
            LEFT JOIN "submission" s ON a.id = s."assignmentId" AND s."deletedAt" IS NULL
            LEFT JOIN "submission_status_type" sst ON s."submissionStatusTypeId" = sst.id
            WHERE a."deletedAt" IS NULL
            GROUP BY a.id, a."assignmentName"
            ORDER BY submission_count DESC;`,
    description: 'Count submissions per assignment',
    category: 'assignments',
    tags: ['assignments', 'submissions', 'count']
  },
  {
    name: 'Assignment completion rates',
    query: `SELECT 
              a."assignmentName",
              COUNT(s.id) as total_submissions,
              COUNT(CASE WHEN sst."submissionStatusTypeName" = 'Submitted' THEN 1 END) as completed_submissions,
              ROUND(
                COUNT(CASE WHEN sst."submissionStatusTypeName" = 'Submitted' THEN 1 END) * 100.0 / 
                NULLIF(COUNT(s.id), 0), 2
              ) as completion_rate_percent
            FROM "assignment" a
            LEFT JOIN "submission" s ON a.id = s."assignmentId" AND s."deletedAt" IS NULL
            LEFT JOIN "submission_status_type" sst ON s."submissionStatusTypeId" = sst.id
            WHERE a."deletedAt" IS NULL
            GROUP BY a.id, a."assignmentName"
            HAVING COUNT(s.id) > 0
            ORDER BY completion_rate_percent DESC;`,
    description: 'Calculate assignment completion rates',
    category: 'assignments',
    tags: ['assignments', 'completion', 'rates']
  },
  {
    name: 'Assignments by difficulty level',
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
  },
  {
    name: 'Draft vs published assignments',
    query: `SELECT 
              CASE 
                WHEN a."draft" = true THEN 'Draft'
                ELSE 'Published'
              END as status,
              COUNT(*) as assignment_count
            FROM "assignment" a
            WHERE a."deletedAt" IS NULL
            GROUP BY status
            ORDER BY assignment_count DESC;`,
    description: 'Count of draft vs published assignments',
    category: 'assignments',
    tags: ['assignments', 'draft', 'published']
  },
  {
    name: 'Assignment turnaround times',
    query: `SELECT 
              at."assignmentType",
              AVG(a."turnAroundTime") as avg_turnaround_hours,
              MIN(a."turnAroundTime") as min_turnaround_hours,
              MAX(a."turnAroundTime") as max_turnaround_hours,
              COUNT(*) as assignment_count
            FROM "assignment" a
            JOIN "assignment_type" at ON a."assignmentTypeId" = at.id
            WHERE a."deletedAt" IS NULL
            GROUP BY at."assignmentTypeName"
            ORDER BY avg_turnaround_hours DESC;`,
    description: 'Analyze assignment turnaround times by type',
    category: 'assignments',
    tags: ['assignments', 'turnaround', 'time']
  },
  {
    name: 'Overdue assignments',
    query: `SELECT 
              a."assignmentName",
              a."dueDate",
              a."createdAt",
              o."organizationName"
            FROM "assignment" a
            JOIN "organization" o ON a."organizationId" = o.id
            WHERE a."deletedAt" IS NULL
              AND a."dueDate" < NOW()
              AND a."active" = true
            ORDER BY a."dueDate" ASC;`,
    description: 'Find assignments that are past their due date',
    category: 'assignments',
    tags: ['assignments', 'overdue', 'due-date']
  },
  {
    name: 'Assignment word limits analysis',
    query: `SELECT 
              at."assignmentType",
              AVG(a."essayWordLimitMin") as avg_min_words,
              AVG(a."essayWordLimitMax") as avg_max_words,
              COUNT(*) as assignment_count
            FROM "assignment" a
            JOIN "assignment_type" at ON a."assignmentTypeId" = at.id
            WHERE a."deletedAt" IS NULL
              AND a."essayWordLimitMin" IS NOT NULL
              AND a."essayWordLimitMax" IS NOT NULL
            GROUP BY at."assignmentTypeName"
            ORDER BY avg_max_words DESC;`,
    description: 'Analyze word limits by assignment type',
    category: 'assignments',
    tags: ['assignments', 'word-limits', 'analysis']
  }
] as const
