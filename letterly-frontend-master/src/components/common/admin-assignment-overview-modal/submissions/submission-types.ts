import type { RawSubmissionData } from '../partials/submission-header'
import type { SubmissionDocument } from '../partials/submission-documents'

// =============================================================================
// BASE SUBMISSION INTERFACES
// =============================================================================

/** Submission usage types for categorization */
export type SubmissionUsageType = 'DRAFT' | 'FEEDBACK'

/** Extended submission type with complete structure */
export interface ExtendedSubmissionType {
  id: number
  submissionTypeName: string
  submissionTypeUsageType: {
    id: number
    submissionTypeUsageName: SubmissionUsageType
  }
}

/** Complete raw submission data from API */
export interface CompleteRawSubmissionData extends RawSubmissionData {
  submissionType?: string
  closed: boolean
  plagiarized: boolean
  plagiarizedDate?: string | null
  wordCount: number
  contentPreview: string
  fullContent: string
  /** Slate.js rich text content structure */
  rawContent: any
  /** Enhanced content with feedback highlights */
  autosaveContent?: string
  feedbackComplete: boolean
  /** Feedback-related data */
  feedback?: {
    complete: boolean
    feedbackAt?: string
    knowledgePointsCount: number
    knowledgePoints?: Array<{
      id: number
      name: string
      feedback: string
      sequenceOfText?: number
      paragraphNumber?: number
    }>
    grades?: Array<{
      id: number
      rubricType: string
      grade: number
      maxGrade: number
      feedback?: string
    }>
    gradesCount: number
  }
  /** Document attachments */
  documents?: SubmissionDocument[]
  /** Knowledge points for highlighting */
  knowledgePoints?: any[]
}

/** Custom DTO for submission processing */
export interface SubmissionTypeData {
  id: number
  submissionTypeName: string
  round?: number
  submissionTypeUsageType: {
    id: number
    submissionTypeUsageName: string
  }
}

export interface SubmissionDto {
  id: number
  submissionAt: string
  closed: boolean
  plagiarized: boolean
  submissionType: SubmissionTypeData
  documents: SubmissionDocument[]
  rawContent: any
  autosaveContent?: string
  wordCount: number
  followedInstructions: boolean
  onTimeSubmission: boolean
  processingComplete: boolean
  feedbackComplete: boolean
}

// =============================================================================
// ASSIGNMENT DATA INTERFACES
// =============================================================================

/** Assignment data context for submissions */
export interface AssignmentContext {
  dueAt?: string | null
  assignmentId?: string
  studentId?: string
  assignmentInstructions?: string
  assignmentName?: string
  classTopic?: {
    id: number
    title: string
    class?: {
      id: number
      className: string
    }
  }
  class?: {
    id: number
    className: string
  }
  classDocuments?: Array<{
    documentName?: string
    fileName?: string
    documentUrl?: string
  }>
  classTopicDocuments?: Array<{
    documentName?: string
    fileName?: string
    documentUrl?: string
  }>
  documents?: Array<{
    documentName?: string
    fileName?: string
    documentUrl?: string
  }>
  assignmentStatus?: {
    id: number
    status: string
  }
}

/** Submissions overview data structure */
export interface SubmissionsOverview {
  totalSubmissions: number
  allSubmissions?: CompleteRawSubmissionData[]
  latestSubmission?: {
    id: number
    submissionAt: string
    submissionDueAt?: string | null // When the student submission was due (assignment due date)
    feedbackDueAt?: string | null // When coach feedback was due (based on turnaround time)
    wordCount: number
    followedInstructions: boolean
    onTimeSubmission: boolean
    // Detailed timing information
    completedOnTime: boolean
    daysCompletedEarlyLate: number // Negative = early, positive = late
    plagiarized: boolean
    plagiarizedDate?: string | null
    processingComplete: boolean
    feedbackComplete: boolean
  }
  progressMetrics: {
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
  assignmentRequirements: {
    instructions: string
    description: string
    maxRounds: number
    turnAroundTime: number
    readingDifficultyLevel: string
    rubricName?: string
    dueDate?: string | null
  }
}

// =============================================================================
// COMPONENT PROP INTERFACES
// =============================================================================

/** Props for main AdminSubmissionsTab component */
export interface AdminSubmissionsTabProps {
  submissionsOverview: SubmissionsOverview | null
  assignmentId: string
  studentId?: string | number
  assignmentDetails?: any // Assignment details including knowledgePointsGroups
  overviewData?: any // Full admin overview data including activity
}

/** Props for individual submission view */
export interface AdminSubmissionViewProps {
  data: SubmissionDto
  isDraft: boolean
  isClosedFeedback: boolean
  rawSubmission: CompleteRawSubmissionData
  assignmentData: AssignmentContext
  totalFeedbackAcrossAllRounds: number
  sortedSubmissions?: CompleteRawSubmissionData[] // For worksheet feedback views to find corresponding drafts
}

/** Props for submission info card */
export interface AdminInfoCardProps {
  isDraft: boolean
  isClosedFeedback: boolean
  hasHighlightingData: boolean
}

/** Props for submission content display */
export interface SubmissionContentProps {
  isDraft: boolean
  _isFeedback: boolean
  rawSubmission: CompleteRawSubmissionData
  assignmentData: AssignmentContext
  data: SubmissionDto
  sortedSubmissions?: CompleteRawSubmissionData[] // For worksheet feedback views to find corresponding drafts
}

// =============================================================================
// UTILITY INTERFACES
// =============================================================================

// SortingOptions removed - backend handles sorting by submission.id ASC

/** Tab rendering data */
export interface TabData {
  id: string
  label: string
  submissionTypeName: string
  isDraft: boolean
  isFeedback: boolean
}

/** State management for active tab */
export interface TabState {
  activeTab: string
  setActiveTab: (tabId: string) => void
}
