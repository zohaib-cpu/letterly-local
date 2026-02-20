'use client'

import React from 'react'
import { AdminDatabaseQuery } from './admin-database-query'

/**
 * Admin Database Query Page Component
 *
 * This page provides a Drizzle Studio-like interface for database management
 * with the following features:
 * - SQL query editor with syntax highlighting
 * - Database schema explorer
 * - Query execution and results display
 * - Query history management
 * - Sample queries for common operations
 * - Export functionality (CSV, JSON)
 * - Security validation for dangerous queries
 *
 * Based on the SQL Interface UI Specification
 */
export default function AdminDatabaseQueryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminDatabaseQuery />
    </div>
  )
}
