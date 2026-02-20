// Constants for the Database Query Interface

// Re-export from the organized sample queries
export {
  ALL_SAMPLE_QUERIES as SAMPLE_QUERIES,
  SAMPLE_QUERY_CATEGORIES,
  SAMPLE_QUERIES_BY_CATEGORY,
  searchSampleQueries,
  getQueriesByCategory,
  getAllTags,
  getQueriesByTag,
  type SampleQuery
} from './sample-queries'

export const DANGEROUS_QUERY_PATTERNS = [
  // DROP operations
  /\bDROP\s+TABLE\b/i,
  /\bDROP\s+DATABASE\b/i,
  /\bDROP\s+INDEX\b/i,
  /\bDROP\s+VIEW\b/i,
  /\bDROP\s+SCHEMA\b/i,

  // TRUNCATE operations
  /\bTRUNCATE\s+TABLE\b/i,

  // ALTER operations
  /\bALTER\s+TABLE\b/i,
  /\bALTER\s+DATABASE\b/i,

  // DELETE operations (standalone commands)
  /\bDELETE\s+FROM\b/i,

  // CREATE operations (standalone commands)
  /\bCREATE\s+TABLE\b/i,
  /\bCREATE\s+DATABASE\b/i,
  /\bCREATE\s+INDEX\b/i,
  /\bCREATE\s+VIEW\b/i,
  /\bCREATE\s+SCHEMA\b/i,

  // INSERT operations
  /\bINSERT\s+INTO\b/i,

  // UPDATE operations
  /\bUPDATE\s+\w+\s+SET\b/i,

  // Dangerous patterns
  /\bDELETE\s+FROM\s+\w+\s+WHERE\s+1\s*=\s*1\b/i, // DELETE without proper WHERE
  /\bUPDATE\s+\w+\s+SET\s+\w+\s*=\s*\w+\s+WHERE\s+1\s*=\s*1\b/i, // UPDATE without proper WHERE
  /\bTRUNCATE\s+TABLE\s+\w+\s+CASCADE\b/i // TRUNCATE with CASCADE
] as const

export const QUERY_LIMITS = {
  MAX_ROWS: 1000,
  MAX_EXECUTION_TIME_MS: 30000,
  MAX_QUERY_LENGTH: 10000
} as const

export const API_ENDPOINTS = {
  EXECUTE_QUERY: '/sql/run',
  GET_SCHEMA: '/sql/schema',
  LOGIN: '/auth/login'
} as const
