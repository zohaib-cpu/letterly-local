import React from 'react'
import type { CompleteRawSubmissionData, SubmissionDto, TabData } from './submission-types'

// =============================================================================
// SUBMISSION UTILITIES
// =============================================================================
// Note: Backend already sorts submissions by submission.id ASC, so no frontend sorting needed

// =============================================================================
// DTO CREATION UTILITIES
// =============================================================================

/**
 * Converts raw submission data to typed DTO for component consumption
 *
 * @param submission - Raw submission data from API
 * @returns Typed submission DTO
 */
export const createSubmissionDto = (submission: CompleteRawSubmissionData): SubmissionDto => {
  const isDraft = submission.submissionType?.toUpperCase().includes('DRAFT') ?? false
  const submissionTypeName = submission.submissionType || `Submission #${submission.id}`

  return {
    id: submission.id,
    submissionAt: submission.submissionAt,
    closed: submission.closed,
    plagiarized: submission.plagiarized || false,
    submissionType: {
      id: submission.id,
      submissionTypeName,
      round: submission.submissionRound || 1,
      submissionTypeUsageType: {
        id: 1,
        submissionTypeUsageName: isDraft ? 'DRAFT' : 'FEEDBACK'
      }
    },
    documents: submission.documents || [],
    rawContent: submission.rawContent,
    autosaveContent: submission.autosaveContent || submission.rawContent,
    wordCount: submission.wordCount || 0,
    followedInstructions: submission.followedInstructions ?? true,
    onTimeSubmission: submission.onTimeSubmission ?? true,
    processingComplete: submission.processingComplete ?? true,
    feedbackComplete: submission.feedbackComplete ?? false
  }
}

/**
 * Creates tab data for submission navigation
 *
 * @param submissions - Array of submissions
 * @returns Array of tab data for rendering
 */
export const createTabData = (submissions: CompleteRawSubmissionData[]): TabData[] => {
  return submissions
    .filter((submission) => {
      // Only show submissions that are closed (both draft and feedback)
      return submission.closed === true
    })
    .map((submission) => {
      const isDraft = submission.submissionType?.toUpperCase().includes('DRAFT') ?? false
      const isFeedback = submission.submissionType?.toUpperCase().includes('FEEDBACK') ?? false
      const submissionTypeName =
        submission.submissionType || `Round ${submission.submissionRound || 1}`

      return {
        id: submission.id.toString(),
        label: submissionTypeName,
        submissionTypeName,
        isDraft,
        isFeedback
      }
    })
}

// =============================================================================
// RENDERING UTILITIES
// =============================================================================

/**
 * Renders a tab label with appropriate styling and content
 *
 * @param submissionTypeName - Name to display on the tab
 * @param isActive - Whether this tab is currently active
 * @returns JSX element for tab label
 */
export const renderTabLabel = (
  submissionTypeName: string,
  isActive: boolean = false
): JSX.Element => {
  return (
    <div className="flex items-center">
      <span className={`text-xs ${isActive ? 'font-medium' : ''}`}>{submissionTypeName}</span>
    </div>
  )
}

/**
 * Formats submission type name for display
 *
 * @param submissionType - Raw submission type string
 * @param submissionRound - Round number fallback
 * @returns Formatted display name
 */
export const formatSubmissionTypeName = (
  submissionType?: string,
  submissionRound?: number
): string => {
  if (submissionType) {
    return submissionType
  }
  return `Round ${submissionRound || 1}`
}

// =============================================================================
// VALIDATION UTILITIES
// =============================================================================

/**
 * Checks if submission has valid content for display
 *
 * @param submission - Submission to validate
 * @returns Boolean indicating if submission has displayable content
 */
export const hasValidContent = (submission: CompleteRawSubmissionData): boolean => {
  return Boolean(
    submission.autosaveContent ||
      submission.fullContent ||
      submission.contentPreview ||
      submission.rawContent
  )
}

/**
 * Determines if submission should show enhanced highlighting view
 *
 * @param submission - Submission to check
 * @returns Boolean indicating if enhanced view is available
 */
export const hasHighlightingData = (submission: CompleteRawSubmissionData): boolean => {
  // Check both autosaveContent and rawContent
  const contentToCheck = submission.autosaveContent || submission.rawContent
  if (!contentToCheck) {
    return false
  }

  try {
    // Convert content to string for analysis
    const contentStr =
      typeof contentToCheck === 'string' ? contentToCheck : JSON.stringify(contentToCheck)

    // Check for various highlighting/comment markers
    const hasHighlights =
      contentStr.includes('"type":"comment"') ||
      contentStr.includes('"highlight"') ||
      contentStr.includes('data-highlight') ||
      contentStr.includes('comment-marker') ||
      contentStr.includes('"commentId"') ||
      contentStr.includes('"isComment"') ||
      contentStr.includes('slate-comment') ||
      contentStr.includes('"marks"') ||
      contentStr.includes('"decorations"')

    return hasHighlights
  } catch (error) {
    console.warn('Error analyzing highlighting data:', error)
    return Boolean(contentToCheck) // Fallback to basic content check
  }
}

/**
 * Determines if submission has valid rich content that can be displayed
 * This is more inclusive than hasHighlightingData - it checks for any structured content
 *
 * @param submission - Submission to check
 * @returns Boolean indicating if rich content view is available
 */
export const hasRichContent = (submission: CompleteRawSubmissionData): boolean => {
  // Check both autosaveContent and rawContent
  const contentToCheck = submission.autosaveContent || submission.rawContent
  if (!contentToCheck) {
    return false
  }

  try {
    // If it's an array (Slate.js format), it's rich content
    if (Array.isArray(contentToCheck)) {
      return contentToCheck.length > 0
    }

    // If it's a string, try to parse it
    if (typeof contentToCheck === 'string') {
      try {
        const parsed = JSON.parse(contentToCheck)
        if (Array.isArray(parsed)) {
          return parsed.length > 0
        }
        // If it's an object with content structure, it's rich content
        return Boolean(parsed && typeof parsed === 'object')
      } catch {
        // If it's not JSON, treat as plain text (still valid content)
        return contentToCheck.trim().length > 0
      }
    }

    // If it's an object, it's likely rich content
    if (typeof contentToCheck === 'object' && contentToCheck !== null) {
      return true
    }

    return false
  } catch (error) {
    console.warn('Error analyzing rich content:', error)
    return Boolean(contentToCheck) // Fallback to basic content check
  }
}

/**
 * Gets the best available content for display from submission
 *
 * @param submission - Submission data
 * @returns Content string or null if no content available
 */
export const getBestAvailableContent = (submission: CompleteRawSubmissionData): string | null => {
  return (
    submission.autosaveContent ||
    submission.fullContent ||
    submission.contentPreview ||
    submission.rawContent ||
    null
  )
}

// =============================================================================
// ASSIGNMENT TYPE UTILITIES
// =============================================================================

/**
 * Supported assignment types for admin modal rendering
 */
export type AssignmentType = 'essay' | 'worksheet' | 'lesson' | 'video'

/**
 * Detects assignment type from assignment data to determine rendering approach
 *
 * @param assignmentData - Assignment context data
 * @returns Assignment type for conditional rendering
 */
export const detectAssignmentType = (assignmentData: any): AssignmentType => {
  // Check multiple potential sources for assignment type
  const typeFromResource = assignmentData?.resource?.data?.assignmentType
  const typeFromDirect = assignmentData?.assignmentType
  const typeFromClassification = assignmentData?.resource?.data?.assignmentClassification?.code

  // Helper function to extract string value from assignment type
  const extractAssignmentTypeString = (typeValue: any): string => {
    if (!typeValue) return ''

    // If it's already a string, return it
    if (typeof typeValue === 'string') return typeValue

    // If it's an object (like {id, code, assignmentType}), extract relevant fields
    if (typeof typeValue === 'object') {
      // Check for common assignment type object properties
      return typeValue.code || typeValue.assignmentType || typeValue.type || ''
    }

    // Fallback to string conversion
    return String(typeValue)
  }

  // Extract assignment type strings from all sources
  const resourceType = extractAssignmentTypeString(typeFromResource)
  const directType = extractAssignmentTypeString(typeFromDirect)
  const classificationType = extractAssignmentTypeString(typeFromClassification)

  // Normalize to lowercase for comparison
  const assignmentType = (resourceType || directType || classificationType || '').toLowerCase()

  // Map backend values to our internal types
  if (assignmentType.includes('worksheet')) {
    return 'worksheet'
  }

  if (assignmentType.includes('lesson')) {
    return 'lesson'
  }

  if (assignmentType.includes('recording') || assignmentType.includes('video')) {
    return 'video'
  }

  // Check for recording assignment by ID as well
  const typeId =
    assignmentData?.resource?.data?.assignmentType?.id ||
    assignmentData?.assignmentType?.id ||
    assignmentData?.assignmentTypeId

  // Check if this is a recording assignment by ID
  // Note: This matches the ASSIGNMENT_TYPE.RECORDING = 4 constant from the backend
  if (typeId === 4 || typeId === '4') {
    console.log('✅ Detected recording assignment by ID:', typeId)
    return 'video'
  }

  // Default to essay for backwards compatibility
  return 'essay'
}

/**
 * Determines if assignment is document-based (worksheet) vs text-based (essay)
 *
 * @param assignmentType - The detected assignment type
 * @returns Boolean indicating if assignment uses document uploads
 */
export const isDocumentBasedAssignment = (assignmentType: AssignmentType): boolean => {
  return assignmentType === 'worksheet'
}

/**
 * Determines if assignment supports rich text editing
 *
 * @param assignmentType - The detected assignment type
 * @returns Boolean indicating if assignment uses text editor
 */
export const isTextBasedAssignment = (assignmentType: AssignmentType): boolean => {
  return assignmentType === 'essay' || assignmentType === 'lesson'
}

/**
 * Determines if assignment is video-based
 *
 * @param assignmentType - The detected assignment type
 * @returns Boolean indicating if assignment uses video submissions
 */
export const isVideoAssignment = (assignmentType: AssignmentType): boolean => {
  return assignmentType === 'video'
}

// =============================================================================
// ANALYSIS UTILITIES
// =============================================================================

/**
 * Analyzes submission status and provides summary information
 *
 * @param submission - Submission to analyze
 * @returns Summary object with key metrics
 */
export const analyzeSubmissionStatus = (submission: CompleteRawSubmissionData) => {
  const isDraft = submission.submissionType?.toUpperCase().includes('DRAFT') ?? false
  const isFeedback = submission.submissionType?.toUpperCase().includes('FEEDBACK') ?? false
  const isClosed = submission.closed === true
  const isClosedFeedback = isFeedback && isClosed

  const hasContent = hasValidContent(submission)
  const hasHighlighting = hasHighlightingData(submission)
  const hasRichContentData = hasRichContent(submission)
  const isComplete = submission.processingComplete && (isDraft || submission.feedbackComplete)

  return {
    isDraft,
    isFeedback,
    isClosed,
    isClosedFeedback,
    hasContent,
    hasHighlighting,
    hasRichContent: hasRichContentData,
    isComplete,
    isOnTime: submission.onTimeSubmission,
    followsInstructions: submission.followedInstructions,
    wordCount: submission.wordCount,
    hasPlagiarism: submission.plagiarized,
    hasDocuments: Boolean(submission.documents && submission.documents.length > 0)
  }
}
