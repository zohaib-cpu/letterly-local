'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, CheckCircle, AlertCircle, Calendar, Timer, User } from 'lucide-react'
import { cn } from '@/utils/cn'

// =============================================================================
// TYPES & CONSTANTS
// =============================================================================

/** Submission type constants from backend (unused but kept for reference) */
const _SUBMISSION_TYPE = {
  DRAFT_1: 1,
  FEEDBACK_1: 2,
  DRAFT_2: 3,
  FEEDBACK_2: 4,
  DRAFT_3: 5,
  FEEDBACK_3: 6,
  DRAFT_4: 7,
  FEEDBACK_4: 8,
  DRAFT_5: 9,
  FEEDBACK_5: 10
} as const

/** Submission status constants from backend */
const SUBMISSION_STATUS_TYPE = {
  WORKING: 1,
  SUBMITTED: 2,
  FEEDBACK_RECEIVED: 3,
  COMPLETE: 4,
  NOT_STARTED: 5
} as const

/** Submission type usage constants (unused but kept for reference) */
const _SUBMISSION_TYPE_USAGE = {
  DRAFT: 1,
  FEEDBACK: 2
} as const

interface SubmissionMetricsProps {
  /** Current submission data */
  submission: {
    id: number
    submissionType: number
    submissionStatusType: number
    submissionAt: string
    feedbackComplete?: boolean
    feedbackDue?: string
    closed: boolean
    processing?: boolean
    plagiarized: boolean
  }
  /** All submissions for this assignment to calculate turnaround */
  allSubmissions?: Array<{
    id: number
    submissionType: number
    submissionStatusType: number
    submissionAt: string
    feedbackComplete?: boolean
    feedbackDue?: string
    closed: boolean
  }>
  /** Assignment context for additional metrics */
  assignmentData?: {
    turnAroundTime?: number
    maxRounds?: number
  }
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/** Check if submission type is a draft */
const isDraftSubmission = (submissionType: number): boolean => {
  return submissionType % 2 === 1 // Odd numbers are drafts (1, 3, 5, 7, 9)
}

/** Check if submission type is feedback */
const isFeedbackSubmission = (submissionType: number): boolean => {
  return submissionType % 2 === 0 // Even numbers are feedback (2, 4, 6, 8, 10)
}

/** Get submission round number */
const getSubmissionRound = (submissionType: number): number => {
  return Math.ceil(submissionType / 2)
}

/** Get submission type name */
const getSubmissionTypeName = (submissionType: number): string => {
  const round = getSubmissionRound(submissionType)
  return isDraftSubmission(submissionType) ? `Draft ${round}` : `Feedback ${round}`
}

/** Get submission status name and styling */
const getSubmissionStatus = (
  submissionStatusType: number,
  feedbackComplete?: boolean,
  processing?: boolean,
  closed?: boolean
): {
  name: string
  variant: 'default' | 'secondary' | 'destructive' | 'success' | 'warning'
  icon: React.ReactNode
} => {
  // Handle processing state
  if (processing) {
    return {
      name: 'Processing',
      variant: 'warning',
      icon: <Timer className="h-3 w-3" />
    }
  }

  // Handle feedback completion for feedback submissions
  if (feedbackComplete) {
    return {
      name: 'Feedback Complete',
      variant: 'success',
      icon: <CheckCircle className="h-3 w-3" />
    }
  }

  // Handle closed submissions
  if (closed) {
    return {
      name: 'Closed',
      variant: 'secondary',
      icon: <CheckCircle className="h-3 w-3" />
    }
  }

  // Map submission status types
  switch (submissionStatusType) {
    case SUBMISSION_STATUS_TYPE.NOT_STARTED:
      return {
        name: 'Not Started',
        variant: 'secondary',
        icon: <Clock className="h-3 w-3" />
      }
    case SUBMISSION_STATUS_TYPE.WORKING:
      return {
        name: 'In Progress',
        variant: 'warning',
        icon: <Timer className="h-3 w-3" />
      }
    case SUBMISSION_STATUS_TYPE.SUBMITTED:
      return {
        name: 'Submitted',
        variant: 'default',
        icon: <CheckCircle className="h-3 w-3" />
      }
    case SUBMISSION_STATUS_TYPE.FEEDBACK_RECEIVED:
      return {
        name: 'Feedback Received',
        variant: 'success',
        icon: <CheckCircle className="h-3 w-3" />
      }
    case SUBMISSION_STATUS_TYPE.COMPLETE:
      return {
        name: 'Complete',
        variant: 'success',
        icon: <CheckCircle className="h-3 w-3" />
      }
    default:
      return {
        name: 'Unknown',
        variant: 'secondary',
        icon: <AlertCircle className="h-3 w-3" />
      }
  }
}

/** Calculate turnaround time between draft and corresponding feedback */
const calculateTurnaroundTime = (
  currentSubmission: SubmissionMetricsProps['submission'],
  allSubmissions: SubmissionMetricsProps['allSubmissions']
): {
  turnaroundDays: number | null
  draftSubmissionDate: string | null
  feedbackCompletionDate: string | null
  isPending: boolean
} => {
  if (!allSubmissions || allSubmissions.length === 0) {
    return {
      turnaroundDays: null,
      draftSubmissionDate: null,
      feedbackCompletionDate: null,
      isPending: false
    }
  }

  const currentRound = getSubmissionRound(currentSubmission.submissionType)
  const isDraft = isDraftSubmission(currentSubmission.submissionType)

  // Find the draft and feedback submissions for the current round
  const draftSubmission = allSubmissions.find(
    (sub) =>
      isDraftSubmission(sub.submissionType) &&
      getSubmissionRound(sub.submissionType) === currentRound
  )

  const feedbackSubmission = allSubmissions.find(
    (sub) =>
      isFeedbackSubmission(sub.submissionType) &&
      getSubmissionRound(sub.submissionType) === currentRound
  )

  if (!draftSubmission) {
    return {
      turnaroundDays: null,
      draftSubmissionDate: null,
      feedbackCompletionDate: null,
      isPending: false
    }
  }

  const draftDate = new Date(draftSubmission.submissionAt)

  // If we're viewing a draft and there's no feedback yet, it's pending
  if (isDraft && (!feedbackSubmission || !feedbackSubmission.feedbackComplete)) {
    const daysSinceDraft = Math.floor((Date.now() - draftDate.getTime()) / (1000 * 60 * 60 * 24))
    return {
      turnaroundDays: daysSinceDraft,
      draftSubmissionDate: draftSubmission.submissionAt,
      feedbackCompletionDate: null,
      isPending: true
    }
  }

  // If we have both draft and completed feedback, calculate actual turnaround
  if (feedbackSubmission && feedbackSubmission.feedbackComplete) {
    const feedbackDate = new Date(feedbackSubmission.submissionAt)
    const turnaroundMs = feedbackDate.getTime() - draftDate.getTime()
    const turnaroundDays = Math.floor(turnaroundMs / (1000 * 60 * 60 * 24))

    return {
      turnaroundDays,
      draftSubmissionDate: draftSubmission.submissionAt,
      feedbackCompletionDate: feedbackSubmission.submissionAt,
      isPending: false
    }
  }

  return {
    turnaroundDays: null,
    draftSubmissionDate: draftSubmission.submissionAt,
    feedbackCompletionDate: null,
    isPending: false
  }
}

/** Format date for display */
const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// =============================================================================
// MAIN COMPONENT
// =============================================================================

export const SubmissionMetrics: React.FC<SubmissionMetricsProps> = ({
  submission,
  allSubmissions,
  assignmentData
}) => {
  const submissionTypeName = getSubmissionTypeName(submission.submissionType)
  const status = getSubmissionStatus(
    submission.submissionStatusType,
    submission.feedbackComplete,
    submission.processing,
    submission.closed
  )

  const turnaroundInfo = calculateTurnaroundTime(submission, allSubmissions)
  const isDraft = isDraftSubmission(submission.submissionType)
  const round = getSubmissionRound(submission.submissionType)

  return (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <User className="h-5 w-5" />
          Submission Metrics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Submission Type and Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">Submission Type</div>
            <Badge variant="secondary" className="text-sm">
              {submissionTypeName}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">Status</div>
            <Badge variant={status.variant} className="text-sm flex items-center gap-1 w-fit">
              {status.icon}
              {status.name}
            </Badge>
          </div>
        </div>

        {/* Submission Date */}
        <div className="space-y-2">
          <div className="text-sm font-medium text-muted-foreground">Submission Date</div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            {formatDate(submission.submissionAt)}
          </div>
        </div>

        {/* Turnaround Time Metrics */}
        {isDraft && turnaroundInfo.draftSubmissionDate && (
          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">Turnaround Time</div>
            <div className="space-y-2">
              {turnaroundInfo.isPending ? (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-500" />
                  <span className="text-sm">
                    <span className="font-medium text-amber-600">
                      {turnaroundInfo.turnaroundDays} days
                    </span>{' '}
                    since draft submission (feedback pending)
                  </span>
                </div>
              ) : turnaroundInfo.feedbackCompletionDate ? (
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">
                    <span className="font-medium text-green-600">
                      {turnaroundInfo.turnaroundDays} days
                    </span>{' '}
                    from draft to feedback completion
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">
                    No feedback completion data available
                  </span>
                </div>
              )}

              {/* Expected turnaround time comparison */}
              {assignmentData?.turnAroundTime && turnaroundInfo.turnaroundDays !== null && (
                <div className="text-xs text-muted-foreground">
                  Expected: {assignmentData.turnAroundTime} days
                  {turnaroundInfo.turnaroundDays > assignmentData.turnAroundTime && (
                    <span className="text-amber-600 ml-1">
                      ({turnaroundInfo.turnaroundDays - assignmentData.turnAroundTime} days over)
                    </span>
                  )}
                  {turnaroundInfo.turnaroundDays <= assignmentData.turnAroundTime &&
                    !turnaroundInfo.isPending && (
                      <span className="text-green-600 ml-1">(on time)</span>
                    )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Feedback Due Date */}
        {submission.feedbackDue && (
          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">Feedback Due</div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              {formatDate(submission.feedbackDue)}
              {new Date(submission.feedbackDue) < new Date() && !submission.feedbackComplete && (
                <Badge variant="destructive" className="text-xs ml-2">
                  Overdue
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Additional Flags */}
        <div className="flex flex-wrap gap-2">
          {submission.plagiarized && (
            <Badge variant="destructive" className="text-xs">
              <AlertCircle className="h-3 w-3 mr-1" />
              Plagiarism Detected
            </Badge>
          )}

          {submission.processing && (
            <Badge variant="warning" className="text-xs">
              <Timer className="h-3 w-3 mr-1" />
              Processing
            </Badge>
          )}

          {submission.closed && (
            <Badge variant="secondary" className="text-xs">
              <CheckCircle className="h-3 w-3 mr-1" />
              Closed
            </Badge>
          )}
        </div>

        {/* Round Progress */}
        {assignmentData?.maxRounds && (
          <div className="space-y-2">
            <div className="text-sm font-medium text-muted-foreground">Round Progress</div>
            <div className="text-sm">
              Round {round} of {assignmentData.maxRounds}
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div
                  className={cn(
                    'h-2 rounded-full transition-all duration-300',
                    round === assignmentData.maxRounds ? 'bg-green-500' : 'bg-blue-500'
                  )}
                  style={{ width: `${(round / assignmentData.maxRounds) * 100}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
