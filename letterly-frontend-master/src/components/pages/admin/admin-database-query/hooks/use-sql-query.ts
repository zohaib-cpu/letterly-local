'use client'

// Custom hook for SQL query management
// Based on the SQL Interface UI Specification

import { useState, useCallback } from 'react'
import { QueryResult, QueryHistoryItem } from '../types'
import { SQLApiClient } from '../api-client'
import { DANGEROUS_QUERY_PATTERNS, QUERY_LIMITS } from '../constants'
import { toast } from 'react-hot-toast'

export interface UseSQLQueryOptions {
  apiClient: SQLApiClient
  maxHistoryItems?: number
}

export interface UseSQLQueryReturn {
  // State
  query: string
  queryParams: string
  results: QueryResult | null
  isLoading: boolean
  error: string | null
  queryHistory: QueryHistoryItem[]

  // Actions
  setQuery: (query: string) => void
  setQueryParams: (params: string) => void
  executeQuery: () => Promise<void>
  clearResults: () => void
  clearError: () => void
  loadQueryFromHistory: (historyItem: QueryHistoryItem) => void
  clearHistory: () => void
}

export function useSQLQuery({
  apiClient,
  maxHistoryItems = 50
}: UseSQLQueryOptions): UseSQLQueryReturn {
  const [query, setQuery] = useState('')
  const [queryParams, setQueryParams] = useState('')
  const [results, setResults] = useState<QueryResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [queryHistory, setQueryHistory] = useState<QueryHistoryItem[]>([])

  // Validate query for dangerous patterns
  const validateQuery = useCallback((query: string): string | null => {
    if (!query.trim()) {
      return 'Please enter a query'
    }

    if (query.length > QUERY_LIMITS.MAX_QUERY_LENGTH) {
      return `Query too long. Maximum length is ${QUERY_LIMITS.MAX_QUERY_LENGTH} characters`
    }

    // Check for dangerous patterns
    for (const pattern of DANGEROUS_QUERY_PATTERNS) {
      if (pattern.test(query)) {
        return 'This query contains potentially dangerous operations. Please review before executing.'
      }
    }

    return null
  }, [])

  // Parse query parameters
  const parseParams = useCallback((paramsString: string): any[] => {
    if (!paramsString.trim()) {
      return []
    }

    try {
      // Handle both JSON array format and comma-separated values
      if (paramsString.trim().startsWith('[') && paramsString.trim().endsWith(']')) {
        return JSON.parse(paramsString)
      } else {
        // Parse comma-separated values
        const values = paramsString.split(',').map((v) => {
          const trimmed = v.trim()
          // Try to parse as number
          if (!isNaN(Number(trimmed))) {
            return Number(trimmed)
          }
          // Try to parse as boolean
          if (trimmed.toLowerCase() === 'true') return true
          if (trimmed.toLowerCase() === 'false') return false
          // Try to parse as null
          if (trimmed.toLowerCase() === 'null') return null
          // Return as string (remove quotes if present)
          return trimmed.replace(/^["']|["']$/g, '')
        })
        return values
      }
    } catch (err) {
      throw new Error('Invalid parameter format. Use comma-separated values or JSON array format')
    }
  }, [])

  // Execute SQL query
  const executeQuery = useCallback(async () => {
    // Validate query
    const validationError = validateQuery(query)
    if (validationError) {
      setError(validationError)
      toast.error(validationError)
      return
    }

    try {
      setIsLoading(true)
      setError(null)

      // Parse parameters
      const params = parseParams(queryParams)

      // Execute query with timeout
      const timeoutPromise = new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error('Query timeout')), QUERY_LIMITS.MAX_EXECUTION_TIME_MS)
      })

      const queryPromise = apiClient.executeQuery(query, params)
      const result = await Promise.race([queryPromise, timeoutPromise])

      // Check row limit
      if (result.rows.length > QUERY_LIMITS.MAX_ROWS) {
        toast.error(
          `Query returned ${result.rows.length} rows, showing first ${QUERY_LIMITS.MAX_ROWS}`
        )
        result.rows = result.rows.slice(0, QUERY_LIMITS.MAX_ROWS)
        result.rowCount = QUERY_LIMITS.MAX_ROWS
      }

      setResults(result)

      // Add to query history
      const historyItem: QueryHistoryItem = {
        id: Date.now().toString(),
        query,
        timestamp: new Date(),
        executionTimeMs: result.executionTimeMs,
        rowCount: result.rowCount
      }

      setQueryHistory((prev) => [historyItem, ...prev.slice(0, maxHistoryItems - 1)])
      toast.success(`Query executed successfully (${result.executionTimeMs}ms)`)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Query execution failed'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [query, queryParams, apiClient, validateQuery, parseParams, maxHistoryItems])

  // Clear results
  const clearResults = useCallback(() => {
    setResults(null)
    setError(null)
  }, [])

  // Clear error
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  // Load query from history
  const loadQueryFromHistory = useCallback((historyItem: QueryHistoryItem) => {
    setQuery(historyItem.query)
    setQueryParams('') // Clear params for user to fill
    clearResults()
  }, [])

  // Clear query history
  const clearHistory = useCallback(() => {
    setQueryHistory([])
    toast.success('Query history cleared')
  }, [])

  return {
    // State
    query,
    queryParams,
    results,
    isLoading,
    error,
    queryHistory,

    // Actions
    setQuery,
    setQueryParams,
    executeQuery,
    clearResults,
    clearError,
    loadQueryFromHistory,
    clearHistory
  }
}
