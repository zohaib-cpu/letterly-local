'use client'

// Custom hook for database schema management
// Based on the SQL Interface UI Specification

import { useState, useEffect, useCallback } from 'react'
import { SchemaInfo, TableInfo } from '../types'
import { SQLApiClient } from '../api-client'
import { toast } from 'react-hot-toast'

export interface UseSchemaOptions {
  apiClient: SQLApiClient
  autoLoad?: boolean
}

export interface UseSchemaReturn {
  // State
  schema: SchemaInfo | null
  isLoading: boolean
  error: string | null
  selectedTable: string | null
  searchTerm: string

  // Actions
  loadSchema: () => Promise<void>
  setSelectedTable: (tableName: string | null) => void
  setSearchTerm: (term: string) => void
  clearError: () => void
  getFilteredTables: () => TableInfo[]
  getTableByName: (tableName: string) => TableInfo | undefined
}

export function useSchema({ apiClient, autoLoad = true }: UseSchemaOptions): UseSchemaReturn {
  const [schema, setSchema] = useState<SchemaInfo | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedTable, setSelectedTable] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Load schema from API
  const loadSchema = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const schemaData = await apiClient.getSchema()
      setSchema(schemaData)
      toast.success('Schema loaded successfully')
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load schema'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }, [apiClient])

  // Auto-load schema on mount
  useEffect(() => {
    if (autoLoad) {
      loadSchema()
    }
  }, [autoLoad, loadSchema])

  // Clear error
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  // Get filtered tables based on search term
  const getFilteredTables = useCallback((): TableInfo[] => {
    if (!schema) return []

    if (!searchTerm.trim()) return schema.tables

    const term = searchTerm.toLowerCase()
    return schema.tables.filter(
      (table) =>
        table.name.toLowerCase().includes(term) ||
        table.columns.some((col) => col.name.toLowerCase().includes(term)) ||
        (table.comment && table.comment.toLowerCase().includes(term))
    )
  }, [schema, searchTerm])

  // Get table by name
  const getTableByName = useCallback(
    (tableName: string): TableInfo | undefined => {
      if (!schema) return undefined
      return schema.tables.find((table) => table.name === tableName)
    },
    [schema]
  )

  return {
    // State
    schema,
    isLoading,
    error,
    selectedTable,
    searchTerm,

    // Actions
    loadSchema,
    setSelectedTable,
    setSearchTerm,
    clearError,
    getFilteredTables,
    getTableByName
  }
}
