// Type definitions for Admin Assignment Overview Modal
import { Descendant } from 'slate'

// =============================================================================
// STATUS OBJECT TYPES
// =============================================================================

/** Status object structure from backend */
export interface StatusObject {
  code: string
  text: string
  color: 'green' | 'red' | 'orange' | 'blue'
}

/** Simple status emoji mapping based on color */
export const getStatusEmoji = (statusObject: StatusObject): string => {
  switch (statusObject.color) {
    case 'green':
      return '🟢' // Green - On time completions
    case 'red':
      return '🔴' // Red - Late completions
    case 'orange':
      return '🟡' // Orange - Due soon
    case 'blue':
      return '🔵' // Blue - Awaiting/waiting statuses
    default:
      return '⚪️' // Default
  }
}

/** Map color names to badge variants */
export const getStatusColor = (
  statusObject: StatusObject
): 'success' | 'destructive' | 'warning' | 'secondary' => {
  switch (statusObject.color) {
    case 'green':
      return 'success'
    case 'red':
      return 'destructive'
    case 'orange':
      return 'warning'
    case 'blue':
      return 'secondary'
    default:
      return 'secondary'
  }
}

/**
 * Calculates and formats how late a submission is
 * @param dueAt - The due date (ISO string)
 * @param submittedAt - The submission date (ISO string)
 * @returns Formatted lateness string (e.g., "2 days late") or null if on time
 */
export const formatLateBy = (dueAt?: string | null, submittedAt?: string | null): string | null => {
  if (!dueAt || !submittedAt) return null

  const dueDate = new Date(dueAt)
  const submissionDate = new Date(submittedAt)

  // Check if both dates are valid
  if (isNaN(dueDate.getTime()) || isNaN(submissionDate.getTime())) {
    console.warn('Invalid date strings provided to formatLateBy:', { dueAt, submittedAt })
    return null
  }

  // Only consider it late if submitted after due date
  if (submissionDate <= dueDate) return null

  const diffTime = submissionDate.getTime() - dueDate.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  return `${diffDays} day${diffDays === 1 ? '' : 's'} late`
}

// =============================================================================
// BASE TYPES
// =============================================================================

/** Basic entity reference with ID and name */
export interface EntityReference {
  id: string
  name: string
}

/** Assignment activity log entry */
export interface ActivityEntry {
  at: string
  actor: string
  type: string
  details: string
}

/** Knowledge point feedback data */
export interface KnowledgePoint {
  id: number
  name: string
  feedback: string
  sequenceOfText?: number
  paragraphNumber?: number
}

/** Grade information for assignments */
export interface Grade {
  id: number
  rubricType: string
  grade: number
  maxGrade: number
  feedback?: string
}

/** Submission feedback details */
export interface SubmissionFeedback {
  complete: boolean
  feedbackAt?: string
  knowledgePointsCount: number
  knowledgePoints?: KnowledgePoint[]
  grades?: Grade[]
  gradesCount: number
}

/** Individual submission data */
export interface SubmissionData {
  id: number
  submissionAt: string
  submissionType: string
  submissionRound: number
  wordCount: number
  contentPreview: string
  fullContent: string
  /** Rich text content from the editor (Slate.js structure) */
  rawContent: Descendant[]
  followedInstructions: boolean
  onTimeSubmission: boolean
  // Detailed timing information
  completedOnTime: boolean
  daysCompletedEarlyLate: number // Negative = early, positive = late
  plagiarized: boolean
  plagiarizedDate?: string
  processingComplete: boolean
  feedbackComplete: boolean
  feedback?: SubmissionFeedback
  closed: boolean
}

/** Progress metrics for student performance */
export interface ProgressMetrics {
  instructionCompliance: number
  studentInstructionCompliance: number
  coachInstructionCompliance: number
  averageWordCount: number
  onTimeStudentSubmissionRate: number
  onTimeCoachFeedbackRate: number
  // Removed aggregate coach feedback timing - now using individual assignment timing at top level
  plagiarismFlags: number
  totalAssignmentsCompleted: number
}

/** Assignment requirements and constraints */
export interface AssignmentRequirements {
  instructions: string
  description: string
  maxRounds: number
  turnAroundTime: number
  readingDifficultyLevel: string
  rubricName?: string
}

/** Latest submission summary */
export interface LatestSubmission {
  id: number
  submissionAt: string
  submissionDueAt?: string // When the student submission was due (assignment due date)
  feedbackDueAt?: string // When coach feedback was due (based on turnaround time)
  wordCount: number
  followedInstructions: boolean
  onTimeSubmission: boolean
  // Detailed timing information
  completedOnTime: boolean
  daysCompletedEarlyLate: number // Negative = early, positive = late
  plagiarized: boolean
  plagiarizedDate?: string
  processingComplete: boolean
  feedbackComplete: boolean
  closed: boolean
}

/** Complete submissions overview data */
export interface SubmissionsOverview {
  totalSubmissions: number
  latestSubmission?: LatestSubmission
  allSubmissions?: SubmissionData[]
  progressMetrics: ProgressMetrics
  assignmentRequirements: AssignmentRequirements
}

/** Diagnostic information for troubleshooting */
export interface DiagnosticInfo {
  missingAssignmentStatus?: boolean
  requestedStudentId?: string
}

// =============================================================================
// MAIN INTERFACE
// =============================================================================

/**
 * Complete admin assignment overview data structure
 * Contains all information needed for the assignment overview modal
 */
export interface AdminOverviewData {
  /** Unique assignment identifier */
  assignmentId: string
  /** Assignment title/name */
  title: string
  /** Type/category of assignment */
  assignmentType: string
  /** Current assignment status */
  assignmentStatus: string
  /** Whether assignment is effectively complete from student/coach perspective */
  isEffectivelyComplete?: boolean
  /** Current round calculated using same logic as student/coach views */
  currentRoundConsistent?: number
  /** Round progress display matching student/coach views */
  roundProgressDisplay?: string
  /** Student assigned to this assignment */
  assignee: EntityReference
  /** Course this assignment belongs to */
  course: EntityReference
  /** Assignment due date (ISO string) */
  dueAt: string | null
  /** Submission timestamp (ISO string) */
  submittedAt: string | null
  /** Grading timestamp (ISO string) */
  gradedAt: string | null
  /** Current submission status object */
  submissionStatus: StatusObject
  /** Current feedback status object */
  feedbackStatus: StatusObject
  /** Days until assignment is due (positive number) */
  daysUntilDue?: number
  /** Days since assignment became overdue (positive number) */
  daysOverdue?: number
  /** Days submitted early (negative) or late (positive). Undefined if not submitted. */
  daysSubmittedEarlyLate?: number
  /** Days graded early (negative) or late (positive). Undefined if not graded. */
  daysGradedEarlyLate?: number
  /** Days since feedback period started (when student submitted). Undefined if not submitted. */
  daysSinceFeedbackPeriodStarted?: number
  /** Confidence score for on-track completion (0-1) */
  onTrackConfidence?: number
  /** Coach feedback timing for this specific assignment */
  coachFeedbackTiming?: {
    feedbackPeriodStartedAt: string | null // When student submitted (feedback period started)
    turnaroundDaysAvailable: number // Days coach has to provide feedback
    isOnTime: boolean | null // Whether feedback was completed on time (null if not graded yet)
    daysRemaining?: number // Days remaining to provide feedback (if not graded yet)
    feedbackClosed: boolean // Whether feedback submission is closed
    feedbackClosedAt: string | null // When feedback was closed/submitted
  }
  /** Activity log entries */
  activity: ActivityEntry[]
  /** Detailed submissions data */
  submissionsOverview?: SubmissionsOverview
  /** Diagnostic information for troubleshooting */
  diagnostics?: DiagnosticInfo
}
