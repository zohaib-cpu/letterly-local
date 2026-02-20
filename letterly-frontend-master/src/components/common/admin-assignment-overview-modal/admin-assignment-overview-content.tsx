'use client'

import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DialogClose } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

import { useAdminAssignmentOverview } from './hooks/useAdminAssignmentOverview'
import { useAssignmentById } from '@/services/query/useAssignmentById'
import { useOrganization } from '@/hooks/useOrganization'
import { useErrorHandler } from './error-boundary'

import { FileText, MessageSquare, BarChart3 } from 'lucide-react'
import { AdminSubmissionsTab } from './admin-submissions-tab'
import { StatusTooltip } from './status-components'
import { StatusTabContent } from './status-tab-content'

// Import extracted components
import { LoadingState, ErrorState } from './admin-modal-ui-components'
import { AssignmentTabContent } from './assignment-tab-content'
import { tabTriggerClassName } from './admin-assignment-utils'
import type { AdminAssignmentOverviewContentProps } from './component-types'

// Main component starts here

export const AdminAssignmentOverviewContent: React.FC<AdminAssignmentOverviewContentProps> = ({
  assignmentId,
  studentId,
  onStudentName
}) => {
  const { organization } = useOrganization()
  const { captureError } = useErrorHandler()
  const { data, isLoading, error, refetch } = useAdminAssignmentOverview(assignmentId, studentId)

  // Fetch full assignment details for the Assignment tab
  const {
    data: assignmentDetails,
    isLoading: assignmentLoading,
    error: assignmentError
  } = useAssignmentById(
    [
      assignmentId,
      organization || '',
      studentId ? { query: { studentId: String(studentId) } } : undefined
    ],
    {
      enabled: !!assignmentId && !!organization
    }
  )

  // Report student name to parent header
  React.useEffect(() => {
    if (onStudentName) onStudentName(data?.assignee?.name)
  }, [data?.assignee?.name, onStudentName])

  // Error handling for React errors
  React.useEffect(() => {
    if (error) {
      captureError(
        new Error(`Failed to load admin assignment overview: ${error.message || 'Unknown error'}`)
      )
    }
  }, [error, captureError])

  if (isLoading) {
    return <LoadingState message="Loading assignment overview..." />
  }

  if (error) {
    return <ErrorState message="Unable to load assignment" onRetry={() => refetch()} />
  }

  if (!data) {
    return (
      <div
        className="flex flex-col items-center justify-center p-8 space-y-4"
        data-testid="admin-assignment-not-found"
      >
        <p className="text-sm text-muted-foreground">Assignment not found</p>
        <DialogClose asChild>
          <Button variant="outlined" data-testid="admin-assignment-not-found-close">
            Close
          </Button>
        </DialogClose>
      </div>
    )
  }

  const defaultTab =
    (data?.submissionsOverview?.totalSubmissions ?? 0) > 0 ? 'submissions' : 'assignment'

  const gridCols = 'sm:grid-cols-3'

  return (
    <Tabs defaultValue={defaultTab} className="w-full" data-testid="admin-overview-tabs">
      <TabsList
        className={`sticky top-0 z-10 flex sm:grid ${gridCols} w-full h-auto px-2 sm:px-0 justify-start bg-white dark:bg-background border-b border-border rounded-none`}
        data-testid="admin-tabs-list"
      >
        {
          <TabsTrigger
            value="status"
            className={tabTriggerClassName}
            data-testid="admin-tab-status"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            <div className="flex items-center gap-2">
              <span>Status</span>
              <StatusTooltip
                status={data.submissionStatus}
                daysUntilDue={data.daysUntilDue}
                daysOverdue={data.daysOverdue}
                label="Student"
                submissionsOverview={data.submissionsOverview}
                submittedAt={data.submittedAt}
              />
              <StatusTooltip
                status={data.feedbackStatus}
                daysUntilDue={data.daysUntilDue}
                daysOverdue={data.daysOverdue}
                label="Coach"
              />
            </div>
          </TabsTrigger>
        }
        <TabsTrigger
          value="assignment"
          className={tabTriggerClassName}
          data-testid="admin-tab-assignment"
        >
          <FileText className="w-4 h-4 mr-2" />
          <div className="flex items-center gap-2">
            <span>Assignment</span>
            {data.assignmentType && (
              <Badge variant="secondary" size="table" data-testid="admin-assignment-type-badge">
                {data.assignmentType.toLowerCase()}
              </Badge>
            )}
          </div>
        </TabsTrigger>
        <TabsTrigger
          value="submissions"
          className={tabTriggerClassName}
          data-testid="admin-tab-submissions"
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          <div className="flex items-center gap-2">
            <span>Submissions</span>
            {(() => {
              const allSubs = data.submissionsOverview?.allSubmissions ?? []
              const maxRounds = data.submissionsOverview?.assignmentRequirements?.maxRounds || 3

              // Find the highest round number from submissions
              let currentRound = 0
              allSubs.forEach((s: any) => {
                if (s?.submissionRound && typeof s.submissionRound === 'number') {
                  currentRound = Math.max(currentRound, s.submissionRound)
                }
              })

              // If no submissions yet, we're on round 1
              if (currentRound === 0) currentRound = 1

              const pillText = `${currentRound}/${maxRounds}`
              const tooltipText = `Assignment Round: ${currentRound} of ${maxRounds} total rounds`

              return (
                <div className="flex items-center gap-1">
                  <Badge
                    variant="secondary"
                    className="text-xs min-w-[1.5rem] h-5 rounded-full px-2 py-0 flex items-center justify-center"
                    data-testid="admin-submissions-count-badge"
                    title={tooltipText}
                  >
                    {pillText}
                  </Badge>
                </div>
              )
            })()}
          </div>
        </TabsTrigger>
      </TabsList>

      {/* Status tab content */}
      {
        <TabsContent
          value="status"
          className="space-y-4 mt-4 pt-1"
          data-testid="admin-tab-content-status"
        >
          <StatusTabContent data={data} />
        </TabsContent>
      }

      <TabsContent
        value="assignment"
        className="space-y-4 mt-4 pt-1"
        data-testid="admin-tab-content-assignment"
      >
        <AssignmentTabContent
          assignmentDetails={assignmentDetails}
          isLoading={assignmentLoading}
          error={assignmentError}
        />
      </TabsContent>

      <TabsContent
        value="submissions"
        className="space-y-4 mt-4 pt-1"
        data-testid="admin-tab-content-submissions"
      >
        <AdminSubmissionsTab
          submissionsOverview={data?.submissionsOverview ?? null}
          assignmentId={assignmentId}
          studentId={studentId}
          assignmentDetails={assignmentDetails}
          overviewData={data}
        />
      </TabsContent>

      {/* Footer removed: handled by modal wrapper footer */}
    </Tabs>
  )
}
