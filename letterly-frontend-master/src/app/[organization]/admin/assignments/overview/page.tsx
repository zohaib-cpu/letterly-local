'use client'

import React from 'react'
import { useSearchParams, useParams } from 'next/navigation'
import { AdminAssignmentOverviewContent } from '@/components/common/admin-assignment-overview-modal/admin-assignment-overview-content'
import { AdminAssignmentOverviewErrorBoundary } from '@/components/common/admin-assignment-overview-modal/error-boundary'
import { useIsAdmin } from '@/hooks/useIsAdmin'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function AdminAssignmentOverviewPage() {
  const searchParams = useSearchParams()
  const params = useParams<{ organization: string }>()
  const isAdmin = useIsAdmin()

  // Get URL parameters
  const assignmentId = searchParams?.get('assignment')
  const studentId = searchParams?.get('student')

  // Access control
  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-2">Access Denied</h1>
          <p className="text-gray-600">Admin privileges required to view this page.</p>
        </div>
      </div>
    )
  }

  // Validation
  if (!assignmentId) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Missing Assignment ID</h1>
          <p className="text-gray-600 mb-4">Please provide an assignment ID in the URL.</p>
          <Link href={`/${params?.organization}/admin/assignments`}>
            <Button>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Assignments
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href={`/${params?.organization}/admin/assignments`}>
              <Button variant="outlined">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Assignments
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">Assignment Overview</h1>
              <p className="text-sm text-gray-500">
                Assignment {assignmentId}
                {studentId && ` • Student ${studentId}`}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[calc(100vh-200px)]">
          <AdminAssignmentOverviewErrorBoundary>
            <AdminAssignmentOverviewContent
              assignmentId={assignmentId}
              studentId={studentId || undefined}
              onStudentName={(name) => {
                // Update document title with student name
                if (name) {
                  document.title = `Assignment Overview - ${name} | Letterly Admin`
                }
              }}
            />
          </AdminAssignmentOverviewErrorBoundary>
        </div>
      </div>
    </div>
  )
}
