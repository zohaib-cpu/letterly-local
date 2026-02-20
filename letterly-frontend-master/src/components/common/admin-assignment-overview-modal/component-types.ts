import type { BadgeProps } from '@/components/ui/badge'
import type { StatusObject, AdminOverviewData } from './types'

// =============================================================================
// SHARED COMPONENT TYPES
// =============================================================================

export interface StatusTooltipProps {
  status: string | StatusObject
  daysUntilDue?: number
  daysOverdue?: number
  label: 'Student' | 'Coach'
  // Optional props for adjusting student status based on submission data
  submissionsOverview?: any
  submittedAt?: string | null
}

export interface StatusBadgeWithEmojiProps {
  statusType: 'Submission' | 'Grading'
  rawStatus: string | StatusObject
  daysUntilDue?: number
  daysOverdue?: number
  getStatusColor: (status: string | StatusObject) => BadgeProps['variant']
  // Optional props for adjusting submission status
  submissionsOverview?: any
  submittedAt?: string | null
}

export interface LoadingStateProps {
  message?: string
}

export interface ErrorStateProps {
  message: string
  onRetry?: () => void
}

export interface DocumentListProps {
  title: string
  documents: Array<{
    documentName?: string
    fileName?: string
    documentUrl?: string
  }>
}

export interface StatusTabContentProps {
  data: AdminOverviewData
}

export interface AssignmentTabContentProps {
  assignmentDetails: any
  isLoading: boolean
  error: any
  courseName?: string
}

export interface AdminAssignmentOverviewContentProps {
  assignmentId: string
  studentId?: string | number
  onStudentName?: (name?: string) => void
}

// =============================================================================
// UTILITY FUNCTION TYPES
// =============================================================================

export type StatusColorFunction = (status: string) => BadgeProps['variant']
export type StatusColorType = 'submission' | 'feedback'

export interface DateFormatOptions {
  includeTooltip?: boolean
  format?: 'short' | 'long'
}
