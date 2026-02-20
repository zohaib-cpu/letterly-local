// Types for the Database Query Interface
// Based on the SQL Interface UI Specification

export interface ColumnInfo {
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

export interface TableInfo {
  name: string
  columns: ColumnInfo[]
  comment?: string
  rowCount?: number
  size?: string
}

export interface QueryResult {
  rows: any[]
  fields: string[]
  rowCount: number
  executionTimeMs: number
}

export interface SchemaInfo {
  tables: TableInfo[]
}

export interface QueryHistoryItem {
  id: string
  query: string
  timestamp: Date
  executionTimeMs: number
  rowCount: number
}

// SampleQuery type is now defined in sample-queries/index.ts

// SQLApiClient is exported from api-client.ts
