'use client'

import React, { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Database,
  Play,
  RefreshCw,
  Table,
  Columns,
  Clock,
  AlertCircle,
  Copy,
  Download,
  Search
} from 'lucide-react'
import { toast } from 'react-hot-toast'
import { SQLApiClient } from './api-client'
import {
  SAMPLE_QUERIES,
  SAMPLE_QUERY_CATEGORIES,
  getQueriesByCategory,
  searchSampleQueries,
  type SampleQuery
} from './constants'
import { containsDangerousPatterns, isReadOnlyQuery } from './utils/query-utils'

// Types based on the SQL Interface UI Specification
interface ColumnInfo {
  name: string
  type: string
  nullable: boolean
  defaultValue?: string
  comment?: string
  isPrimaryKey?: boolean
  isForeignKey?: boolean
  foreignTable?: string
  foreignColumn?: string
}

interface TableInfo {
  name: string
  columns: ColumnInfo[]
  comment?: string
  rowCount?: number
  size?: string
}

interface QueryResult {
  rows: any[]
  fields: string[]
  rowCount: number
  executionTimeMs: number
}

interface SchemaInfo {
  tables: TableInfo[]
}

interface QueryHistoryItem {
  id: string
  query: string
  timestamp: Date
  executionTimeMs: number
  rowCount: number
}

export default function AdminDatabaseQuery() {
  // Get organization from URL params
  const params = useParams<{ organization: string }>()
  const organization = params?.organization

  // State management
  const [query, setQuery] = useState('')
  const [queryParams, setQueryParams] = useState('')
  const [results, setResults] = useState<QueryResult | null>(null)
  const [schema, setSchema] = useState<SchemaInfo | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedTable, setSelectedTable] = useState<string | null>(null)
  const [queryHistory, setQueryHistory] = useState<QueryHistoryItem[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [sampleQuerySearch, setSampleQuerySearch] = useState('')

  // Initialize API client with organization
  const apiClient = React.useMemo(() => new SQLApiClient(organization || 'default'), [organization])

  // Load schema from API
  const loadSchema = React.useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const schemaData = await apiClient.getSchema()
      setSchema(schemaData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load schema')
      toast.error('Failed to load database schema')
    } finally {
      setIsLoading(false)
    }
  }, [apiClient])

  // Load schema on component mount
  useEffect(() => {
    if (organization) {
      loadSchema()
    }
  }, [organization, loadSchema])

  // Filter sample queries based on category and search
  const filteredSampleQueries = React.useMemo(() => {
    let queries = SAMPLE_QUERIES

    // Filter by category
    if (selectedCategory !== 'all') {
      queries = getQueriesByCategory(selectedCategory)
    }

    // Filter by search term
    if (sampleQuerySearch.trim()) {
      queries = searchSampleQueries(sampleQuerySearch)
    }

    return queries
  }, [selectedCategory, sampleQuerySearch])

  // Show error if no organization
  if (!organization) {
    return (
      <div className="container mx-auto p-6">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Organization not found. Please ensure you&apos;re accessing this page from a valid
            organization context.
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  // Execute SQL query
  const executeQuery = async () => {
    if (!query.trim()) {
      toast.error('Please enter a query')
      return
    }

    // Check for dangerous patterns
    const { isDangerous, matchedPattern } = containsDangerousPatterns(query)
    if (isDangerous) {
      const errorMessage = `Dangerous operation detected: ${matchedPattern}. Only SELECT queries are allowed.`
      setError(errorMessage)
      toast.error(errorMessage)
      return
    }

    // Check if query is read-only
    if (!isReadOnlyQuery(query)) {
      const errorMessage =
        'Only read-only queries (SELECT, WITH, EXPLAIN, DESCRIBE, SHOW) are allowed.'
      setError(errorMessage)
      toast.error(errorMessage)
      return
    }

    try {
      setIsLoading(true)
      setError(null)

      // Parse parameters if provided
      let params: any[] = []
      if (queryParams.trim()) {
        try {
          params = JSON.parse(`[${queryParams}]`)
        } catch {
          toast.error('Invalid parameter format. Use comma-separated values like: 1, "text", true')
          return
        }
      }

      const result = await apiClient.executeQuery(query, params)
      setResults(result)

      // Add to query history
      const historyItem: QueryHistoryItem = {
        id: Date.now().toString(),
        query,
        timestamp: new Date(),
        executionTimeMs: result.executionTimeMs,
        rowCount: result.rowCount
      }
      setQueryHistory((prev) => [historyItem, ...prev.slice(0, 49)]) // Keep last 50 queries

      toast.success(`Query executed successfully (${result.executionTimeMs}ms)`)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Query execution failed'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  // Load sample query
  const loadSampleQuery = (sampleQuery: SampleQuery) => {
    setQuery(sampleQuery.query)
    if (sampleQuery.hasParams) {
      setQueryParams('') // Clear params for user to fill
    }
  }

  // Copy query to clipboard
  const copyQuery = () => {
    navigator.clipboard.writeText(query)
    toast.success('Query copied to clipboard')
  }

  // Export results to CSV
  const exportToCSV = () => {
    if (!results) return

    const headers = results.fields.join(',')
    const rows = results.rows.map((row) =>
      results.fields
        .map((field) => {
          const value = row[field]
          return typeof value === 'string' && value.includes(',') ? `"${value}"` : value
        })
        .join(',')
    )

    const csv = [headers, ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `query-results-${Date.now()}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  // Filter tables based on search
  const filteredTables =
    schema?.tables.filter(
      (table) =>
        table.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        table.columns.some((col) => col.name.toLowerCase().includes(searchTerm.toLowerCase()))
    ) || []

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Database className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold">Database Query Interface</h1>
        </div>
        <Button onClick={loadSchema} disabled={isLoading} variant="outlined">
          <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh Schema
        </Button>
      </div>

      <Tabs defaultValue="query" className="space-y-4">
        <TabsList>
          <TabsTrigger value="query">Query Editor</TabsTrigger>
          <TabsTrigger value="schema">Schema Explorer</TabsTrigger>
          <TabsTrigger value="history">Query History</TabsTrigger>
        </TabsList>

        <TabsContent value="query" className="space-y-6">
          {/* Top Row: Query Editor and Sample Queries */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* SQL Query Editor */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  SQL Query Editor
                  <div className="flex space-x-2">
                    <Button onClick={copyQuery} variant="outlined">
                      <Copy className="h-4 w-4 mr-1" />
                      Copy
                    </Button>
                    <Button onClick={executeQuery} disabled={isLoading || !query.trim()}>
                      <Play className="h-4 w-4 mr-1" />
                      {isLoading ? 'Executing...' : 'Execute'}
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="query">SQL Query</Label>
                  <textarea
                    id="query"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter your SQL query here..."
                    className="w-full h-64 p-3 border rounded-md font-mono text-sm"
                    style={{ fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace' }}
                  />
                </div>

                <div>
                  <Label htmlFor="params">Parameters (JSON array)</Label>
                  <Input
                    id="params"
                    value={queryParams}
                    onChange={(e) => setQueryParams(e.target.value)}
                    placeholder='1, "text", true'
                    className="font-mono"
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    Enter comma-separated values for query parameters
                  </p>
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Sample Queries */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Sample Queries
                  <Badge variant="secondary">{filteredSampleQueries.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Category Filter */}
                <div>
                  <Label htmlFor="category-filter">Category</Label>
                  <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full p-2 border rounded-md text-sm"
                  >
                    <option value="all">All Categories</option>
                    {SAMPLE_QUERY_CATEGORIES.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Search Filter */}
                <div>
                  <Label htmlFor="query-search">Search Queries</Label>
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                    <Input
                      id="query-search"
                      placeholder="Search queries..."
                      value={sampleQuerySearch}
                      onChange={(e) => setSampleQuerySearch(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                </div>

                {/* Sample Queries List */}
                <ScrollArea className="h-64">
                  <div className="space-y-2">
                    {filteredSampleQueries.map((sample, index) => (
                      <Button
                        key={index}
                        variant="outlined"
                        className="w-full justify-start text-left h-auto p-3"
                        onClick={() => loadSampleQuery(sample)}
                      >
                        <div className="w-full">
                          <div className="font-medium text-sm">{sample.name}</div>
                          {sample.description && (
                            <div className="text-xs text-gray-500 mt-1 line-clamp-2">
                              {sample.description}
                            </div>
                          )}
                          <div className="flex items-center gap-2 mt-2">
                            {sample.hasParams && (
                              <Badge variant="secondary" className="text-xs">
                                Parameters
                              </Badge>
                            )}
                            <Badge variant="secondary" className="text-xs">
                              {sample.category}
                            </Badge>
                          </div>
                        </div>
                      </Button>
                    ))}
                    {filteredSampleQueries.length === 0 && (
                      <div className="text-center py-4 text-gray-500 text-sm">
                        No queries found matching your criteria
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Query Results - Full Width Row */}
          {results && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Query Results
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>{results.executionTimeMs}ms</span>
                      <span>•</span>
                      <span>{results.rowCount} rows</span>
                    </div>
                    <Button onClick={exportToCSV} variant="outlined">
                      <Download className="h-4 w-4 mr-1" />
                      Export CSV
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div
                    className="overflow-auto"
                    style={{ maxHeight: 'calc(100vh - 400px)', minHeight: '400px' }}
                  >
                    <table className="w-full border-collapse min-w-full">
                      <thead className="sticky top-0 z-10">
                        <tr className="border-b bg-gray-50">
                          {results.fields.map((field) => (
                            <th
                              key={field}
                              className="text-left p-2 font-medium bg-gray-50 whitespace-nowrap min-w-[120px]"
                            >
                              {field}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {results.rows.map((row, index) => (
                          <tr key={index} className="border-b hover:bg-gray-50">
                            {results.fields.map((field) => (
                              <td
                                key={field}
                                className="p-2 text-sm whitespace-nowrap min-w-[120px]"
                              >
                                {row[field] !== null ? (
                                  String(row[field])
                                ) : (
                                  <span className="text-gray-400 italic">null</span>
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="schema" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Database Schema
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search tables or columns..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 w-64"
                    />
                  </div>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-8">
                  <RefreshCw className="h-6 w-6 animate-spin mr-2" />
                  Loading schema...
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredTables.map((table) => (
                    <Card
                      key={table.name}
                      className={`cursor-pointer transition-colors ${
                        selectedTable === table.name ? 'ring-2 ring-blue-500' : ''
                      }`}
                      onClick={() =>
                        setSelectedTable(selectedTable === table.name ? null : table.name)
                      }
                    >
                      <CardHeader className="pb-2">
                        <CardTitle className="flex items-center text-lg">
                          <Table className="h-5 w-5 mr-2 text-blue-600" />
                          {table.name}
                        </CardTitle>
                        {table.comment && <p className="text-sm text-gray-600">{table.comment}</p>}
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex items-center text-sm text-gray-500">
                            <Columns className="h-4 w-4 mr-1" />
                            {table.columns.length} columns
                          </div>
                          {table.rowCount !== undefined && (
                            <div className="text-sm text-gray-500">
                              {table.rowCount.toLocaleString()} rows
                            </div>
                          )}
                        </div>

                        {selectedTable === table.name && (
                          <div className="mt-4 pt-4 border-t">
                            <div className="space-y-2">
                              <h4 className="font-medium text-sm">Columns:</h4>
                              {table.columns.map((column) => (
                                <div
                                  key={column.name}
                                  className="flex items-center justify-between text-sm"
                                >
                                  <div className="flex items-center space-x-2">
                                    <span className="font-mono">{column.name}</span>
                                    {column.isPrimaryKey && (
                                      <Badge variant="secondary" className="text-xs">
                                        PK
                                      </Badge>
                                    )}
                                    {column.isForeignKey && (
                                      <Badge variant="default" className="text-xs">
                                        FK
                                      </Badge>
                                    )}
                                  </div>
                                  <div className="text-gray-500">
                                    {column.type}
                                    {!column.nullable && <span className="text-red-500">*</span>}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Query History</CardTitle>
            </CardHeader>
            <CardContent>
              {queryHistory.length === 0 ? (
                <div className="text-center py-8 text-gray-500">No queries executed yet</div>
              ) : (
                <div className="space-y-2">
                  {queryHistory.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => setQuery(item.query)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-mono text-sm truncate flex-1 mr-4">{item.query}</div>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <Clock className="h-3 w-3" />
                          <span>{item.executionTimeMs}ms</span>
                          <span>•</span>
                          <span>{item.rowCount} rows</span>
                          <span>•</span>
                          <span>{item.timestamp.toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
