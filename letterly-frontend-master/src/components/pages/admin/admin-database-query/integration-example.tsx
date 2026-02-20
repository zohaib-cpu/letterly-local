// Integration Example for Admin Database Query Component
// This shows how to integrate the component into your admin routing

import React from 'react'
import AdminDatabaseQuery from './admin-database-query'
import { SQLApiClient } from './api-client'

/**
 * Example: Basic Integration
 *
 * This is the simplest way to integrate the database query component.
 * The component will automatically get the organization from URL params
 * and handle authentication and API communication internally.
 */
export function BasicIntegration() {
  return (
    <div className="admin-page">
      <AdminDatabaseQuery />
    </div>
  )
}

/**
 * Example: Integration with Custom API Client
 *
 * This shows how to use a custom API client with pre-configured settings.
 */
export function CustomApiClientIntegration() {
  // Create API client with custom configuration
  const _apiClient = new SQLApiClient(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001')

  // Set authentication token (if you have it)
  // apiClient.setToken(userToken);

  return (
    <div className="admin-page">
      <AdminDatabaseQuery />
    </div>
  )
}

/**
 * Example: Integration with Authentication Context
 *
 * This shows how to integrate with your existing authentication system.
 */
export function AuthenticatedIntegration({ userToken }: { userToken: string }) {
  const apiClient = new SQLApiClient(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001')

  // Set the user's authentication token
  React.useEffect(() => {
    if (userToken) {
      apiClient.setToken(userToken)
    }
  }, [userToken])

  return (
    <div className="admin-page">
      <AdminDatabaseQuery />
    </div>
  )
}

/**
 * Example: Integration with Error Boundary
 *
 * This shows how to wrap the component with error handling.
 */
export function ErrorBoundaryIntegration() {
  return (
    <div className="admin-page">
      <ErrorBoundary fallback={<DatabaseQueryErrorFallback />}>
        <AdminDatabaseQuery />
      </ErrorBoundary>
    </div>
  )
}

function DatabaseQueryErrorFallback() {
  return (
    <div className="flex items-center justify-center h-96">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Database Query Interface Unavailable
        </h2>
        <p className="text-gray-600 mb-4">
          There was an error loading the database query interface.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    </div>
  )
}

/**
 * Example: Integration with Admin Layout
 *
 * This shows how to integrate with your existing admin layout structure.
 */
export function AdminLayoutIntegration() {
  return (
    <div className="admin-layout">
      <div className="admin-header">
        <h1>Database Management</h1>
        <p>Query and explore your database schema</p>
      </div>

      <div className="admin-content">
        <AdminDatabaseQuery />
      </div>
    </div>
  )
}

/**
 * Example: Next.js Page Integration
 *
 * This shows how to use the component in a Next.js page.
 */
export default function DatabaseQueryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Database Query Interface</h1>
          <p className="text-gray-600 mt-2">Execute SQL queries and explore your database schema</p>
        </div>

        <AdminDatabaseQuery />
      </div>
    </div>
  )
}

// Error Boundary Component (you'll need to implement this)
interface ErrorBoundaryProps {
  children: React.ReactNode
  fallback: React.ReactNode
}

function ErrorBoundary({ children, fallback: _fallback }: ErrorBoundaryProps) {
  // Implement your error boundary logic here
  // This is a placeholder - you should use a proper error boundary library
  return <>{children}</>
}
