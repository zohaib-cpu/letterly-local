'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

// Import extracted components and utilities
import { AdminSubmissionView } from './submissions/admin-submission-view'
import {
  createSubmissionDto,
  createTabData,
  renderTabLabel,
  analyzeSubmissionStatus
} from './submissions/submission-utils'
import type {
  AdminSubmissionsTabProps,
  CompleteRawSubmissionData
} from './submissions/submission-types'

// =============================================================================
// MAIN ADMIN SUBMISSIONS TAB COMPONENT
// =============================================================================

/**
 * Main component for displaying submissions in the admin assignment overview.
 * Handles tab navigation and orchestrates display of individual submissions.
 *
 * @param submissionsOverview - Complete submissions data from API
 * @param assignmentId - Assignment identifier (unused but preserved for API compatibility)
 * @param studentId - Student identifier (unused but preserved for API compatibility)
 * @returns Tabbed submission interface or empty state
 */
export const AdminSubmissionsTab: React.FC<AdminSubmissionsTabProps> = ({
  submissionsOverview,
  assignmentId: _assignmentId,
  studentId: _studentId,
  assignmentDetails,
  overviewData // eslint-disable-line @typescript-eslint/no-unused-vars
}) => {
  const [activeTab, setActiveTab] = useState<string>('')

  // Use submissions directly from backend (already sorted by submission.id ASC)
  const submissions = useMemo((): CompleteRawSubmissionData[] => {
    if (!submissionsOverview?.allSubmissions) return []
    return submissionsOverview.allSubmissions
  }, [submissionsOverview?.allSubmissions])

  // Create tab data for navigation
  const tabData = useMemo(() => createTabData(submissions), [submissions])

  // Set default active tab to newest submission (use last closed submission from backend-sorted array)
  useEffect(() => {
    if (!activeTab && submissions.length > 0) {
      // Filter to only closed submissions (same logic as createTabData)
      const closedSubmissions = submissions.filter((submission) => {
        return submission.closed === true
      })

      if (closedSubmissions.length === 0) {
        // If no closed submissions, fallback to first submission
        setActiveTab(submissions[0].id.toString())
        return
      }

      // Since backend sorts by submission.id ASC, the last closed submission is the newest by creation
      const newestSubmission = closedSubmissions[closedSubmissions.length - 1]
      setActiveTab(newestSubmission.id.toString())
    }
  }, [activeTab, submissions])

  // Early returns for empty states
  if (!submissionsOverview || !submissionsOverview.allSubmissions) {
    return <EmptyStateCard message="No submissions found for this assignment." />
  }

  if (submissions.length === 0) {
    return (
      <EmptyStateCard
        message="No submissions have been made for this assignment yet."
        variant="warning"
      />
    )
  }

  // Use full assignment details instead of limited context
  const assignmentData = assignmentDetails || {
    dueAt: submissionsOverview.assignmentRequirements?.dueDate || null
  }

  return (
    <div className="h-full flex flex-col" data-testid="admin-submissions-tab-container">
      <SubmissionTabs activeTab={activeTab} setActiveTab={setActiveTab} tabData={tabData} />

      <SubmissionContent
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sortedSubmissions={submissions}
        assignmentData={assignmentData}
        activityData={overviewData?.activity}
        overviewData={overviewData}
      />
    </div>
  )
}

// =============================================================================
// SUB-COMPONENTS
// =============================================================================

interface EmptyStateCardProps {
  message: string
  variant?: 'default' | 'warning'
}

/**
 * Displays empty state when no submissions are available
 */
const EmptyStateCard: React.FC<EmptyStateCardProps> = ({ message, variant = 'default' }) => (
  <Card data-testid="admin-submissions-empty-state">
    <CardContent className="pt-6">
      <div className="text-center py-8">
        <p
          className={
            variant === 'warning' ? 'text-yellow-600 dark:text-yellow-400' : 'text-muted-foreground'
          }
          data-testid="admin-submissions-empty-message"
        >
          {message}
        </p>
      </div>
    </CardContent>
  </Card>
)

interface SubmissionTabsProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  tabData: ReturnType<typeof createTabData>
}

/**
 * Renders the sticky tab navigation header
 */
const SubmissionTabs: React.FC<SubmissionTabsProps> = ({ activeTab, setActiveTab, tabData }) => (
  <div
    className="sticky top-0 z-10 bg-white dark:bg-gray-900 border-b pb-4 mb-4 -mx-4 px-4"
    data-testid="admin-submission-tabs-header"
  >
    <Tabs value={activeTab} onValueChange={setActiveTab} data-testid="admin-submission-tabs">
      <div className="overflow-x-auto">
        <TabsList
          className="inline-flex w-max border border-gray-200"
          data-testid="admin-submission-tabs-list"
        >
          {tabData.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="px-6 min-w-fit"
              data-testid={`admin-submission-tab-${tab.id}`}
            >
              {renderTabLabel(tab.submissionTypeName, activeTab === tab.id)}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
    </Tabs>
  </div>
)

interface SubmissionContentProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  sortedSubmissions: CompleteRawSubmissionData[]
  assignmentData: any // Full assignment details including knowledgePointsGroups
  activityData?: any[] // Activity data from overview
  overviewData?: any // Admin assignment overview data
}

/**
 * Renders the scrollable content area with individual submission views
 */
const SubmissionContent: React.FC<SubmissionContentProps> = ({
  activeTab,
  setActiveTab,
  sortedSubmissions,
  assignmentData: _assignmentData,
  activityData,
  overviewData
}) => {
  // Calculate total feedback count across all submissions
  const totalFeedbackAcrossAllRounds = sortedSubmissions.reduce((total, submission) => {
    // Try to get feedback count from the submission's feedback data
    const feedbackCount = submission.feedback?.gradesCount || 0
    return total + feedbackCount
  }, 0)

  return (
    <div className="flex-1 overflow-auto" data-testid="admin-submission-content-area">
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        data-testid="admin-submission-content-tabs"
      >
        {sortedSubmissions.map((submission) => {
          const submissionDto = createSubmissionDto(submission)
          const analysis = analyzeSubmissionStatus(submission)

          return (
            <TabsContent
              key={submission.id}
              value={submission.id.toString()}
              className="mt-0"
              data-testid={`admin-submission-content-${submission.id}`}
            >
              <AdminSubmissionView
                data={submissionDto}
                isDraft={analysis.isDraft}
                isClosedFeedback={analysis.isClosedFeedback}
                rawSubmission={submission}
                assignmentData={{
                  ...(overviewData || {}), // Use overviewData which contains course information, with fallback
                  activity: activityData
                }}
                totalFeedbackAcrossAllRounds={totalFeedbackAcrossAllRounds}
                sortedSubmissions={sortedSubmissions}
              />
            </TabsContent>
          )
        })}
      </Tabs>
    </div>
  )
}
