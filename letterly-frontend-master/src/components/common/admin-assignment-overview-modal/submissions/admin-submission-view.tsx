'use client'

import React from 'react'

import { AdminInfoCard } from './admin-info-card'
import { SubmissionContent } from './submission-content'
import { hasHighlightingData, analyzeSubmissionStatus } from './submission-utils'
import type { AdminSubmissionViewProps } from './submission-types'

// =============================================================================
// ADMIN SUBMISSION VIEW COMPONENT
// =============================================================================

/**
 * Main component for displaying a single submission in the admin interface.
 * Orchestrates the display of submission header, info card, content, and documents.
 *
 * @param data - Processed submission DTO
 * @param isDraft - Whether this is a draft submission
 * @param isClosedFeedback - Whether this is a closed feedback submission
 * @param rawSubmission - Raw submission data from API
 * @param assignmentData - Assignment context information
 * @returns Complete submission view component
 */
export const AdminSubmissionView: React.FC<AdminSubmissionViewProps> = ({
  data,
  isDraft,
  isClosedFeedback,
  rawSubmission,
  assignmentData = {},
  sortedSubmissions
}) => {
  // Analyze submission for display decisions
  const hasHighlighting = hasHighlightingData(rawSubmission)

  return (
    <div className="space-y-6" data-testid={`admin-submission-view-${rawSubmission.id}`}>
      <AdminInfoCard
        isDraft={isDraft}
        isClosedFeedback={isClosedFeedback}
        hasHighlightingData={hasHighlighting}
      />
      <SubmissionContent
        isDraft={isDraft}
        _isFeedback={isClosedFeedback}
        rawSubmission={rawSubmission}
        assignmentData={assignmentData}
        data={data}
        sortedSubmissions={sortedSubmissions}
      />
    </div>
  )
}

// =============================================================================
// HELPER COMPONENTS
// =============================================================================

interface SubmissionDebugInfoProps {
  analysis: ReturnType<typeof analyzeSubmissionStatus>
  rawSubmission: any
}

/**
 * Debug component that shows submission analysis in development mode
 */
const _SubmissionDebugInfo: React.FC<SubmissionDebugInfoProps> = ({ analysis, rawSubmission }) => (
  <details className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg text-xs">
    <summary className="cursor-pointer font-medium mb-2">🔍 Debug Info (Development Only)</summary>
    <div className="space-y-2 text-gray-600 dark:text-gray-400">
      <div>
        <strong>Analysis:</strong> {JSON.stringify(analysis, null, 2)}
      </div>
      <div>
        <strong>Raw ID:</strong> {rawSubmission.id}
      </div>
      <div>
        <strong>Type:</strong> {rawSubmission.submissionType}
      </div>
      <div>
        <strong>Round:</strong> {rawSubmission.submissionRound}
      </div>
      <div>
        <strong>Word Count:</strong> {rawSubmission.wordCount}
      </div>
      <div>
        <strong>Has Highlighting:</strong> {analysis.hasHighlighting ? '✅' : '❌'}
      </div>
      <div>
        <strong>Processing Complete:</strong> {analysis.isComplete ? '✅' : '❌'}
      </div>
      <div>
        <strong>Documents:</strong>{' '}
        {analysis.hasDocuments ? `${rawSubmission.documents?.length || 0} files` : 'None'}
      </div>
    </div>
  </details>
)

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Formats submission date for display
 *
 * @param submissionAt - ISO date string
 * @returns Formatted date string for display
 */
const _formatSubmissionDate = (submissionAt: string): string => {
  try {
    return new Date(submissionAt).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    })
  } catch (error) {
    console.warn('Failed to format submission date:', submissionAt)
    return submissionAt
  }
}

/**
 * Extracts count metrics from submission data for display
 *
 * @param rawSubmission - Raw submission data from API
 * @param totalFeedbackAcrossAllRounds - Total feedback count across all rounds/submissions
 * @returns Object containing various count metrics
 */
const _extractSubmissionCounts = (rawSubmission: any, totalFeedbackAcrossAllRounds: number) => {
  const submissionsOverview = rawSubmission.submissionsOverview || {}
  const allSubmissions = submissionsOverview.allSubmissions || []

  // For admin views, we need to access feedback data from the correct structure
  // The current submission's feedback data (if it exists)
  let currentFeedback = null
  let knowledgePointsCount = 0
  let feedbackItemsCount = 0

  // Try to get data from the new detailedFeedback structure first
  if (rawSubmission.detailedFeedback) {
    knowledgePointsCount = rawSubmission.detailedFeedback.feedbackKnowledgePoints?.length || 0
    feedbackItemsCount = rawSubmission.detailedFeedback.comments?.length || 0
  }

  // Fallback to old feedback structure if detailedFeedback not available
  if (!rawSubmission.detailedFeedback) {
    // Try to find feedback data - could be at root level or in submission arrays
    if (rawSubmission.feedback) {
      currentFeedback = rawSubmission.feedback
    } else if (allSubmissions.length > 0) {
      // Find the latest submission with feedback data
      const submissionWithFeedback = allSubmissions
        .filter((sub: any) => sub.feedback)
        .sort(
          (a: any, b: any) =>
            new Date(b.submissionAt).getTime() - new Date(a.submissionAt).getTime()
        )[0]
      if (submissionWithFeedback) {
        currentFeedback = submissionWithFeedback.feedback
      }
    }

    // Use fallback counts from old structure
    knowledgePointsCount = currentFeedback?.knowledgePointsCount || 0
    feedbackItemsCount = currentFeedback?.gradesCount || 0
  }

  // Use the total feedback count passed from parent component
  // This ensures "All Comments" shows the true total across all rounds
  const totalFeedbackItems = totalFeedbackAcrossAllRounds

  return {
    wordCount: rawSubmission.wordCount || 0,
    knowledgePointsCount,
    feedbackItemsCount,
    totalFeedbackItems: totalFeedbackItems
  }
}
