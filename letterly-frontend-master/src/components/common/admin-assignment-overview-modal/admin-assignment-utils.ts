import type { BadgeProps } from '@/components/ui/badge'
import type { StatusColorFunction, StatusColorType } from './component-types'

// =============================================================================
// STATUS COLOR UTILITIES
// =============================================================================

/**
 * Unified status color function for both submission and feedback statuses
 * @param status - The status string to get color for
 * @param type - The type of status (submission or feedback)
 * @returns Badge variant for styling
 */
export const getStatusColor = (status: string, type: StatusColorType): BadgeProps['variant'] => {
  const statusVariant = status.toLowerCase()

  const submissionVariants = [
    'overdue',
    'due soon',
    'on track',
    'submitted on time',
    'late but submitted',
    'no due date'
  ] as const

  const feedbackVariants = [
    'waiting for submission',
    'grading overdue',
    'grading due soon',
    'awaiting feedback',
    'graded on time',
    'graded late'
  ] as const

  const validVariants = type === 'submission' ? submissionVariants : feedbackVariants

  if ((validVariants as readonly string[]).includes(statusVariant)) {
    return statusVariant as any
  }

  // Unified fallback mapping
  const fallbackMap: Record<string, BadgeProps['variant']> = {
    // Submission fallbacks
    overdue: 'destructive',
    'due soon': 'warning',
    'on track': 'success',
    'submitted on time': 'success',
    'late but submitted': 'secondary',
    // Feedback fallbacks
    'grading overdue': 'destructive',
    'grading due soon': 'warning',
    'graded on time': 'success',
    'graded late': 'secondary',
    'awaiting feedback': 'default',
    'waiting for submission': 'secondary'
  }

  return fallbackMap[statusVariant] || 'default'
}

/**
 * Creates a status color function for submissions
 */
export const getSubmissionStatusColor: StatusColorFunction = (status: string) =>
  getStatusColor(status, 'submission')

/**
 * Creates a status color function for feedback
 */
export const getFeedbackStatusColor: StatusColorFunction = (status: string) =>
  getStatusColor(status, 'feedback')

// =============================================================================
// DATE FORMATTING UTILITIES
// =============================================================================

/**
 * Formats date information for display with tooltip
 * @param dateString - ISO date string or null
 * @returns Object with formatted local date and UTC string for tooltip
 */
export const formatDateInfo = (dateString: string | null) => {
  if (!dateString) return null

  const date = new Date(dateString)
  // Check if the date is valid
  if (isNaN(date.getTime())) {
    console.warn('Invalid date string provided to formatDateInfo:', dateString)
    return null
  }
  // Local time with timezone abbreviation
  const formattedLocal = date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  })
  // UTC representation for tooltip
  const utc = date.toUTCString()

  return {
    formattedLocal,
    utc
  }
}

// =============================================================================
// TAB STYLING UTILITIES
// =============================================================================

/**
 * Common tab trigger styling for traditional tab look with multi-line support
 */
export const tabTriggerClassName =
  'rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-sm bg-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-all duration-200 py-2.5 px-3 sm:px-4 font-medium relative min-h-[52px] flex items-center justify-center whitespace-nowrap shrink-0 text-sm sm:text-base'

/**
 * Common details row styling with extra small text
 */
export const detailsRowClassName =
  'flex items-center justify-between rounded px-3 py-1.5 [&_span]:!text-xs'
