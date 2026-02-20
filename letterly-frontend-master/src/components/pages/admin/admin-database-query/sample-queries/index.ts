// Sample Queries Index
// Exports all sample queries organized by category

import { DATABASE_QUERIES } from './database-queries'
import { USER_QUERIES } from './user-queries'
import { ORGANIZATION_QUERIES } from './organization-queries'
import { ASSIGNMENT_QUERIES } from './assignment-queries'
import { CLASS_QUERIES } from './class-queries'
import { DOCUMENT_QUERIES } from './document-queries'
import { ANALYTICS_QUERIES } from './analytics-queries'
import { SYSTEM_QUERIES } from './system-queries'

export interface SampleQuery {
  name: string
  query: string
  hasParams?: boolean
  description?: string
  category: string
  tags: string[]
}

export const SAMPLE_QUERY_CATEGORIES = [
  {
    id: 'database',
    name: 'Database Management',
    description: 'Schema exploration and database administration queries',
    icon: 'Database'
  },
  {
    id: 'users',
    name: 'Users & Authentication',
    description: 'User management, registration, and authentication queries',
    icon: 'Users'
  },
  {
    id: 'organizations',
    name: 'Organizations',
    description: 'Organization management and configuration queries',
    icon: 'Building'
  },
  {
    id: 'assignments',
    name: 'Assignments',
    description: 'Assignment creation, management, and analytics queries',
    icon: 'FileText'
  },
  {
    id: 'classes',
    name: 'Classes & Courses',
    description: 'Class management, enrollment, and course analytics',
    icon: 'BookOpen'
  },
  {
    id: 'documents',
    name: 'Documents & Files',
    description: 'Document management, storage, and file analytics',
    icon: 'File'
  },
  {
    id: 'analytics',
    name: 'Analytics & Reports',
    description: 'Business intelligence and reporting queries',
    icon: 'BarChart'
  },
  {
    id: 'system',
    name: 'System & Performance',
    description: 'System monitoring, performance, and maintenance queries',
    icon: 'Monitor'
  }
] as const

// Combine all queries
export const ALL_SAMPLE_QUERIES: SampleQuery[] = [
  ...DATABASE_QUERIES,
  ...USER_QUERIES,
  ...ORGANIZATION_QUERIES,
  ...ASSIGNMENT_QUERIES,
  ...CLASS_QUERIES,
  ...DOCUMENT_QUERIES,
  ...ANALYTICS_QUERIES,
  ...SYSTEM_QUERIES
]

// Group queries by category
export const SAMPLE_QUERIES_BY_CATEGORY = {
  database: DATABASE_QUERIES,
  users: USER_QUERIES,
  organizations: ORGANIZATION_QUERIES,
  assignments: ASSIGNMENT_QUERIES,
  classes: CLASS_QUERIES,
  documents: DOCUMENT_QUERIES,
  analytics: ANALYTICS_QUERIES,
  system: SYSTEM_QUERIES
} as const

// Search queries by name, description, or tags
export function searchSampleQueries(searchTerm: string): SampleQuery[] {
  const term = searchTerm.toLowerCase()
  return ALL_SAMPLE_QUERIES.filter(
    (query) =>
      query.name.toLowerCase().includes(term) ||
      query.description?.toLowerCase().includes(term) ||
      query.tags?.some((tag) => tag.toLowerCase().includes(term))
  )
}

// Get queries by category
export function getQueriesByCategory(categoryId: string): SampleQuery[] {
  return SAMPLE_QUERIES_BY_CATEGORY[categoryId as keyof typeof SAMPLE_QUERIES_BY_CATEGORY] || []
}

// Get all unique tags
export function getAllTags(): string[] {
  const tags = new Set<string>()
  ALL_SAMPLE_QUERIES.forEach((query) => {
    query.tags?.forEach((tag) => tags.add(tag))
  })
  return Array.from(tags).sort()
}

// Get queries by tag
export function getQueriesByTag(tag: string): SampleQuery[] {
  return ALL_SAMPLE_QUERIES.filter((query) => query.tags?.includes(tag))
}
