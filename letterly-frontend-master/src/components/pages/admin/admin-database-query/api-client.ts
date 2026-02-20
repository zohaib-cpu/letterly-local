// API Client for SQL Interface
// Based on the SQL Interface UI Specification
// Uses Next.js API proxy endpoints for organization-scoped access

import { QueryResult, SchemaInfo } from './types'

export class SQLApiClient {
  private organization: string
  private baseUrl: string
  private token: string | null = null

  constructor(organization: string, baseUrl?: string) {
    this.organization = organization
    this.baseUrl = baseUrl || '/api'
  }

  setToken(token: string): void {
    this.token = token
  }

  private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    // Ensure we use absolute URLs starting with /api/
    const url = `${this.baseUrl}/${this.organization}${endpoint}`

    console.log('🔍 SQL API Client making request to:', url)

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers
      }
    })

    if (!response.ok) {
      let errorMessage = `API Error: ${response.status}`
      try {
        const errorData = await response.json()
        errorMessage = errorData.error || errorData.message || errorMessage
      } catch {
        const errorText = await response.text()
        errorMessage = errorText || errorMessage
      }
      throw new Error(errorMessage)
    }

    return response.json()
  }

  async executeQuery(query: string, params?: any[]): Promise<QueryResult> {
    return this.makeRequest<QueryResult>('/sql/run', {
      method: 'POST',
      body: JSON.stringify({ query, params })
    })
  }

  async getSchema(): Promise<SchemaInfo> {
    return this.makeRequest<SchemaInfo>('/sql/schema')
  }

  // Utility method to check if client is properly configured
  isConfigured(): boolean {
    return !!this.organization
  }

  // Get current organization
  getOrganization(): string {
    return this.organization
  }

  // Update organization (useful for multi-tenant scenarios)
  setOrganization(organization: string): void {
    this.organization = organization
  }
}
