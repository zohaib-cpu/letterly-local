// Utility functions for SQL query management
// Based on the SQL Interface UI Specification

import { QueryResult } from '../types'

/**
 * Export query results to CSV format
 */
export function exportToCSV(results: QueryResult, filename?: string): void {
  const headers = results.fields.join(',')
  const rows = results.rows.map((row) =>
    results.fields
      .map((field) => {
        const value = row[field]
        // Escape CSV values that contain commas, quotes, or newlines
        if (
          typeof value === 'string' &&
          (value.includes(',') || value.includes('"') || value.includes('\n'))
        ) {
          return `"${value.replace(/"/g, '""')}"`
        }
        return value
      })
      .join(',')
  )

  const csv = [headers, ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename || `query-results-${Date.now()}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

/**
 * Export query results to JSON format
 */
export function exportToJSON(results: QueryResult, filename?: string): void {
  const json = JSON.stringify(results, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename || `query-results-${Date.now()}.json`
  a.click()
  URL.revokeObjectURL(url)
}

/**
 * Copy query results to clipboard
 */
export async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text)
  } catch (err) {
    // Fallback for older browsers
    const textArea = document.createElement('textarea')
    textArea.value = text
    document.body.appendChild(textArea)
    textArea.select()
    document.execCommand('copy')
    document.body.removeChild(textArea)
  }
}

/**
 * Format query execution time for display
 */
export function formatExecutionTime(ms: number): string {
  if (ms < 1000) {
    return `${ms}ms`
  } else if (ms < 60000) {
    return `${(ms / 1000).toFixed(1)}s`
  } else {
    const minutes = Math.floor(ms / 60000)
    const seconds = ((ms % 60000) / 1000).toFixed(1)
    return `${minutes}m ${seconds}s`
  }
}

/**
 * Format row count for display
 */
export function formatRowCount(count: number): string {
  if (count < 1000) {
    return count.toString()
  } else if (count < 1000000) {
    return `${(count / 1000).toFixed(1)}K`
  } else {
    return `${(count / 1000000).toFixed(1)}M`
  }
}

/**
 * Validate SQL query for basic syntax
 */
export function validateQuerySyntax(query: string): { isValid: boolean; error?: string } {
  const trimmed = query.trim()

  if (!trimmed) {
    return { isValid: false, error: 'Query cannot be empty' }
  }

  // Check for balanced parentheses
  let parenCount = 0
  for (const char of trimmed) {
    if (char === '(') parenCount++
    if (char === ')') parenCount--
    if (parenCount < 0) {
      return { isValid: false, error: 'Unmatched closing parenthesis' }
    }
  }
  if (parenCount > 0) {
    return { isValid: false, error: 'Unmatched opening parenthesis' }
  }

  // Check for balanced quotes
  let inSingleQuote = false
  let inDoubleQuote = false
  for (let i = 0; i < trimmed.length; i++) {
    const char = trimmed[i]
    const prevChar = i > 0 ? trimmed[i - 1] : ''

    if (char === "'" && prevChar !== '\\') {
      inSingleQuote = !inSingleQuote
    }
    if (char === '"' && prevChar !== '\\') {
      inDoubleQuote = !inDoubleQuote
    }
  }

  if (inSingleQuote) {
    return { isValid: false, error: 'Unmatched single quote' }
  }
  if (inDoubleQuote) {
    return { isValid: false, error: 'Unmatched double quote' }
  }

  return { isValid: true }
}

/**
 * Format SQL query for better readability
 */
export function formatSQL(query: string): string {
  // Basic SQL formatting - this is a simplified version
  // In a real application, you might want to use a proper SQL formatter library

  let formatted = query
    .replace(/\s+/g, ' ') // Normalize whitespace
    .trim()

  // Add line breaks before major keywords
  const keywords = [
    'SELECT',
    'FROM',
    'WHERE',
    'JOIN',
    'LEFT JOIN',
    'RIGHT JOIN',
    'INNER JOIN',
    'GROUP BY',
    'ORDER BY',
    'HAVING',
    'UNION'
  ]

  for (const keyword of keywords) {
    const regex = new RegExp(`\\b${keyword}\\b`, 'gi')
    formatted = formatted.replace(regex, `\n${keyword}`)
  }

  // Clean up extra whitespace and newlines
  formatted = formatted
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .join('\n')

  return formatted
}

/**
 * Extract table names from a SQL query
 */
export function extractTableNames(query: string): string[] {
  const tableRegex = /FROM\s+(\w+)|JOIN\s+(\w+)/gi
  const tables: string[] = []
  let match

  while ((match = tableRegex.exec(query)) !== null) {
    const tableName = match[1] || match[2]
    if (tableName && !tables.includes(tableName)) {
      tables.push(tableName)
    }
  }

  return tables
}

/**
 * Check if a query contains dangerous patterns
 * Uses word boundaries to avoid matching keywords within other words
 */
export function containsDangerousPatterns(query: string): {
  isDangerous: boolean
  matchedPattern?: string
} {
  const trimmed = query.trim()
  const upperQuery = trimmed.toUpperCase()

  // Dangerous operation patterns - only match at statement boundaries
  const dangerousPatterns = [
    // DROP operations - must be at start of statement or after semicolon
    { pattern: /(^|\s|;)\s*DROP\s+TABLE\b/i, name: 'DROP TABLE' },
    { pattern: /(^|\s|;)\s*DROP\s+DATABASE\b/i, name: 'DROP DATABASE' },
    { pattern: /(^|\s|;)\s*DROP\s+INDEX\b/i, name: 'DROP INDEX' },
    { pattern: /(^|\s|;)\s*DROP\s+VIEW\b/i, name: 'DROP VIEW' },
    { pattern: /(^|\s|;)\s*DROP\s+SCHEMA\b/i, name: 'DROP SCHEMA' },

    // TRUNCATE operations
    { pattern: /(^|\s|;)\s*TRUNCATE\s+TABLE\b/i, name: 'TRUNCATE TABLE' },

    // ALTER operations
    { pattern: /(^|\s|;)\s*ALTER\s+TABLE\b/i, name: 'ALTER TABLE' },
    { pattern: /(^|\s|;)\s*ALTER\s+DATABASE\b/i, name: 'ALTER DATABASE' },

    // DELETE operations
    { pattern: /(^|\s|;)\s*DELETE\s+FROM\b/i, name: 'DELETE FROM' },

    // CREATE operations
    { pattern: /(^|\s|;)\s*CREATE\s+TABLE\b/i, name: 'CREATE TABLE' },
    { pattern: /(^|\s|;)\s*CREATE\s+DATABASE\b/i, name: 'CREATE DATABASE' },
    { pattern: /(^|\s|;)\s*CREATE\s+INDEX\b/i, name: 'CREATE INDEX' },
    { pattern: /(^|\s|;)\s*CREATE\s+VIEW\b/i, name: 'CREATE VIEW' },
    { pattern: /(^|\s|;)\s*CREATE\s+SCHEMA\b/i, name: 'CREATE SCHEMA' },

    // INSERT operations
    { pattern: /(^|\s|;)\s*INSERT\s+INTO\b/i, name: 'INSERT INTO' },

    // UPDATE operations
    { pattern: /(^|\s|;)\s*UPDATE\s+\w+\s+SET\b/i, name: 'UPDATE SET' },

    // Other dangerous operations
    { pattern: /(^|\s|;)\s*GRANT\b/i, name: 'GRANT' },
    { pattern: /(^|\s|;)\s*REVOKE\b/i, name: 'REVOKE' },
    { pattern: /(^|\s|;)\s*COMMIT\b/i, name: 'COMMIT' },
    { pattern: /(^|\s|;)\s*ROLLBACK\b/i, name: 'ROLLBACK' }
  ]

  // Check if any dangerous pattern matches
  for (const { pattern, name } of dangerousPatterns) {
    if (pattern.test(upperQuery)) {
      return { isDangerous: true, matchedPattern: name }
    }
  }

  return { isDangerous: false }
}

/**
 * Check if a query is read-only (SELECT only)
 * Uses word boundaries to avoid matching keywords within other words
 */
export function isReadOnlyQuery(query: string): boolean {
  const trimmed = query.trim()
  const readOnlyKeywords = ['SELECT', 'WITH', 'EXPLAIN', 'DESCRIBE', 'SHOW']

  // Remove SQL comments (-- and /* */) to find the actual first keyword
  const cleanQuery = trimmed
    .replace(/--.*$/gm, '') // Remove single-line comments
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove multi-line comments
    .trim()

  // Convert to uppercase for case-insensitive comparison
  const upperQuery = cleanQuery.toUpperCase()

  // Check if the query starts with a read-only keyword
  const firstWord = upperQuery.split(/\s+/)[0]
  if (readOnlyKeywords.includes(firstWord)) {
    return true
  }

  // Check for dangerous patterns
  const { isDangerous } = containsDangerousPatterns(query)
  if (isDangerous) {
    return false
  }

  // If we can't determine, assume it's not read-only for safety
  return false
}
