'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { useStudentAssignments } from '@/services/query/useStudentAssignments'
import { useSubscriptionStatus } from '@/services/query/useSubscriptionStatus'
import { AssignmentDto } from '@/services/LetterlyApi'
import { Badge } from '@/components/ui/badge'
import { getBadgeVariant } from '@/utils/get-badge-variant'
import { format } from 'date-fns'
import { cn } from '@/utils/cn'
import {
  ChevronDown,
  ChevronUp,
  Lock,
  FileText,
  MessageSquare,
  PenTool,
  ClipboardList,
  ArrowRight,
  Video
} from 'lucide-react'
import { getAssignmentComponent } from '../utils/assignment-components'

export interface ClassTopic {
  id: number
  title: string
  closed: boolean
  description?: string
}

// Assignment type icons mapping
const getAssignmentTypeIcon = (type: string) => {
  const normalizedType = type.toUpperCase()
  switch (normalizedType) {
    case 'LESSON':
      return (
        <div className="p-2 rounded" style={{ backgroundColor: '#DCE7FD' }}>
          <FileText className="w-6 h-6" style={{ color: '#5039BD' }} />
        </div>
      )
    case 'RECORDING':
      return (
        <div className="p-2 rounded" style={{ backgroundColor: '#FAF0D2' }}>
          <Video className="w-6 h-6" style={{ color: '#EBC45B' }} />
        </div>
      )
    case 'ESSAY':
      return (
        <div className="p-2 rounded" style={{ backgroundColor: '#F9E8FF' }}>
          <PenTool className="w-6 h-6" style={{ color: '#BD47B3' }} />
        </div>
      )
    case 'WORKSHEET':
      return (
        <div className="p-2 rounded" style={{ backgroundColor: '#DDF7F8' }}>
          <ClipboardList className="w-6 h-6" style={{ color: '#78B0B6' }} />
        </div>
      )
    default:
      return (
        <div className="p-2 rounded bg-gray-100">
          <FileText className="w-6 h-6 text-gray-500" />
        </div>
      )
  }
}

// Assignment type descriptions mapping
const getAssignmentTypeDescription = (type: string): string => {
  const normalizedType = type.toUpperCase()
  switch (normalizedType) {
    case 'LESSON':
      return 'Learn a new writing skill through guided instruction.'
    case 'RECORDING':
      return 'Write a focused essay responding to a clear prompt.'
    case 'ESSAY':
      return 'Record your thoughts aloud to develop your ideas.'
    case 'WORKSHEET':
      return 'Complete targeted practice to strengthen specific writing skills.'
    default:
      return ''
  }
}

// Function to strip HTML tags from a string
const stripHtml = (html: string | null | undefined): string => {
  if (!html) return ''
  if (typeof window === 'undefined') {
    // Server-side: simple regex fallback
    return html.replace(/<[^>]*>/g, '').trim()
  }
  try {
    const parser = new DOMParser()
    const doc = parser.parseFromString(html, 'text/html')
    return doc.body.textContent || doc.body.innerText || ''
  } catch {
    // Fallback to regex if parsing fails
    return html.replace(/<[^>]*>/g, '').trim()
  }
}

// Function to check if due date is overdue
const isOverdue = (dueDate: string): boolean => {
  if (!dueDate) return false
  
  try {
    // Parse the date - new Date() handles ISO format strings correctly
    const due = new Date(dueDate)
    const now = new Date()
    
    // Check if the date is valid
    if (isNaN(due.getTime())) {
      return false
    }
    
    // Compare timestamps - if now is greater than due date, it's overdue
    // We compare milliseconds to ensure accurate comparison
    const nowTime = now.getTime()
    const dueTime = due.getTime()
    
    return nowTime > dueTime
  } catch (error) {
    // Silently fail if date parsing fails
    return false
  }
}

// Get status button text and color for Syllabus tab
const getStatusButtonInfo = (statusText: string | undefined, isSyllabusTab: boolean) => {
  if (!statusText) {
    if (isSyllabusTab) {
      return { text: 'Start', backgroundColor: '#AE27A0' }
    }
    return { text: 'Start', color: 'bg-purple-700 hover:bg-purple-800' }
  }

  const normalizedStatus = statusText.toLowerCase()

  if (normalizedStatus === 'not started' || normalizedStatus.includes('not started')) {
    if (isSyllabusTab) {
      return { text: 'Start', backgroundColor: '#AE27A0' }
    }
    return { text: 'Start', color: 'bg-purple-700 hover:bg-purple-800' }
  }

  if (
    normalizedStatus === 'in progress' ||
    normalizedStatus.includes('in progress') ||
    normalizedStatus.includes('draft')
  ) {
    if (isSyllabusTab) {
      return { text: 'In Progress', backgroundColor: '#E7A038' }
    }
    return { text: 'In Progress', color: 'bg-orange-500 hover:bg-orange-600' }
  }

  if (
    normalizedStatus === 'completed' ||
    normalizedStatus.includes('completed') ||
    normalizedStatus.includes('published')
  ) {
    if (isSyllabusTab) {
      return { text: 'Completed', backgroundColor: '#7DA655' }
    }
    return { text: 'Completed', color: 'bg-green-500 hover:bg-green-600' }
  }

  // Default to "In Progress" for other statuses
  if (isSyllabusTab) {
    return { text: 'In Progress', backgroundColor: '#E7A038' }
  }
  return { text: 'In Progress', color: 'bg-orange-500 hover:bg-orange-600' }
}

export interface ClassTopicAssignmentsSectionProps {
  topic: ClassTopic
  isExpanded: boolean
  onToggle: () => void
  organization: string
  classId: number
  parentHeaders: any
  isSubscriptionClass: boolean
  isClassDataPending: boolean
  hasClassData: boolean
  tabId: string
  isActiveTab: boolean
  // Filter function to determine which assignments to show
  filterAssignments?: (assignment: AssignmentDto) => boolean
  // Empty state message
  emptyStateMessage?: string
}

export const ClassTopicAssignmentsSection: React.FC<ClassTopicAssignmentsSectionProps> = ({
  topic,
  isExpanded,
  onToggle,
  organization,
  classId,
  parentHeaders,
  isSubscriptionClass,
  isClassDataPending,
  hasClassData,
  tabId,
  isActiveTab,
  filterAssignments,
  emptyStateMessage = 'No assignments available yet.'
}) => {
  const router = useRouter()
  const { data: assignmentsData } = useStudentAssignments(
    [organization, classId, topic.id, { page: 1, take: 100 }, { headers: parentHeaders }],
    {
      enabled: isExpanded
    }
  )

  const allAssignments = assignmentsData?.rawData?.data || []
  // Apply filter if provided, otherwise show all assignments
  const assignments = filterAssignments ? allAssignments.filter(filterAssignments) : allAssignments

  // Check subscription status to determine assignment access
  const { data: subscriptionStatusData } = useSubscriptionStatus([
    organization,
    {
      headers: parentHeaders
    }
  ])

  const hasSubscription = subscriptionStatusData?.hasSubscription || false
  const isSyllabusTab = tabId === 'syllabus'

  // Shared function to handle assignment navigation
  const handleAssignmentNavigation = (
    assignmentType: string,
    assignmentId: number,
    e: React.MouseEvent,
    stopPropagation = false
  ) => {
    if (stopPropagation) {
      e.stopPropagation()
    }

    const normalizedType = assignmentType.toUpperCase()
    let url: string | null = null

    // Map all assignment types to their route paths
    if (normalizedType === 'LESSON') {
      url = `/${organization}/student/assignments/lesson/${assignmentId}`
    } else if (normalizedType === 'ESSAY') {
      url = `/${organization}/student/assignments/essay/${assignmentId}`
    } else if (normalizedType === 'WORKSHEET') {
      url = `/${organization}/student/assignments/worksheet/${assignmentId}`
    } else if (normalizedType === 'RECORDING') {
      url = `/${organization}/student/assignments/recording/${assignmentId}`
    }

    if (url) {
      if (e.metaKey || e.ctrlKey) {
        // Open in new tab when modifier key is pressed
        window.open(url, '_blank')
      } else {
        router.push(url)
      }
      return true // Indicates navigation was handled
    }

    return false // Indicates navigation was not handled, should open dialog
  }

  return (
    <div className="border rounded-lg bg-white">
      {/* Class topic header - clickable to expand/collapse */}
      <div
        className="p-4 hover:bg-gray-50 cursor-pointer flex items-center justify-between"
        onClick={onToggle}
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <button className="flex items-center gap-2 font-bold text-left">
              {isExpanded ? (
                <ChevronUp size={16} className="text-muted-foreground" />
              ) : (
                <ChevronDown size={16} className="text-muted-foreground" />
              )}
              <span>{topic.title}</span>
            </button>
          </div>
          {topic.description && (
            <p className="text-sm text-muted-foreground ml-6">{topic.description}</p>
          )}
        </div>
      </div>

      {/* Expanded assignments list */}
      {isExpanded && (
        <div className={cn('border-t divide-y', isSyllabusTab ? 'bg-white' : 'bg-gray-50')}>
          {assignments.length === 0 ? (
            <div className="p-4 text-sm text-muted-foreground">{emptyStateMessage}</div>
          ) : (
            <>
              {/* Column headers for Assignments tab */}
              {!isSyllabusTab && assignments.length > 0 && (
                <div className="grid grid-cols-5 gap-4 p-4 pl-12 bg-gray-100 border-b font-semibold text-sm text-gray-700">
                  <div className="flex items-center gap-1">
                    Assignment Name
                    <ChevronDown size={14} className="text-gray-400" />
                  </div>
                  <div className="flex items-center gap-1">
                    Assignment Type
                    <ChevronDown size={14} className="text-gray-400" />
                  </div>
                  <div className="flex items-center gap-1">
                    Assignment Status
                    <ChevronDown size={14} className="text-gray-400" />
                  </div>
                  <div className="flex items-center gap-1">
                    Assignment Progress
                    <ChevronDown size={14} className="text-gray-400" />
                  </div>
                  <div className="flex items-center gap-1">
                    Due Date
                    <ChevronDown size={14} className="text-gray-400" />
                  </div>
                </div>
              )}
              {assignments.map((assignment: AssignmentDto) => {
                const assignmentType = (
                  assignment.assignmentType?.assignmentType || ''
                ).toUpperCase()
                const Component = getAssignmentComponent(assignmentType)
                // Handle null assignmentStatus for unsubscribed users in subscription classes
                const { latestSubmission, latestFeedback } = assignment.assignmentStatus || {}
                // @ts-expect-error API error
                const roundSubmission = latestSubmission?.submissionType?.round
                // @ts-expect-error API error
                const roundFeedback = latestFeedback?.submissionType?.round
                const round = Math.max(roundSubmission ?? 1, roundFeedback ?? 1)

                // Check if assignment can be opened
                // Allow opening if:
                // 1. Class is not a subscription class, OR
                // 2. User has subscription (grants access to all assignments), OR
                // 3. Assignment is explicitly free (preview access)
                // Also ensure class data is loaded before allowing access
                const canOpenAssignment =
                  !isClassDataPending &&
                  hasClassData &&
                  (!isSubscriptionClass || hasSubscription || Boolean(assignment.isFree) === true)

                const statusText =
                  assignment.assignmentStatus?.assignmentOverallStatusType?.displayText
                const statusButtonInfo = getStatusButtonInfo(statusText, isSyllabusTab)
                // Show lock icon for subscription classes when user is unsubscribed and assignment is not free
                const showLockIcon =
                  isSubscriptionClass && !hasSubscription && Boolean(assignment.isFree) === false

                // Render Syllabus tab layout
                if (isSyllabusTab) {
                  return (
                    <div
                      key={assignment.id}
                      className={cn(
                        'p-4 pl-12 relative flex items-center justify-between',
                        canOpenAssignment
                          ? 'hover:bg-gray-100 cursor-pointer'
                          : 'opacity-60 cursor-not-allowed'
                      )}
                      style={!canOpenAssignment ? { pointerEvents: 'none' } : undefined}
                      onClick={(e) => {
                        // Early return if assignment cannot be opened - prevent any interaction
                        if (!canOpenAssignment) {
                          e.preventDefault()
                          e.stopPropagation()
                          e.nativeEvent.stopImmediatePropagation()
                          return
                        }
                        // Prevent dialog trigger when clicking on interactive elements
                        const target = e.target as HTMLElement
                        if (
                          target.closest('button') ||
                          target.closest('a') ||
                          target.closest('[role="button"]')
                        ) {
                          return
                        }
                        // Try to navigate to assignment page (for LESSON/ESSAY types)
                        const navigated = handleAssignmentNavigation(
                          assignmentType,
                          assignment.id,
                          e,
                          false
                        )
                        if (navigated) {
                          return
                        }
                        // If navigation wasn't handled, open assignment dialog
                        // Programmatically click the hidden trigger button to open assignment dialog
                        // Only trigger the button in the active tab to prevent duplicate dialogs
                        const triggerButton = document.querySelector(
                          `button[data-assignment-id="${assignment.id}"][data-tab-id="${tabId}"]`
                        ) as HTMLButtonElement
                        if (triggerButton) {
                          triggerButton.click()
                        }
                      }}
                      onMouseDown={(e) => {
                        // Also prevent on mousedown to catch it earlier
                        if (!canOpenAssignment) {
                          e.preventDefault()
                          e.stopPropagation()
                          e.nativeEvent.stopImmediatePropagation()
                        }
                      }}
                    >
                      {/* Left side: Icon, Title, Type Label, Description */}
                      <div className="flex gap-3 flex-1">
                        {/* Assignment type icon - spans full height of title and description */}
                        <div className="flex-shrink-0 flex items-start pt-0.5">
                          {getAssignmentTypeIcon(assignmentType)}
                        </div>

                        {/* Title, label, and description */}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="font-semibold text-primary">
                              {assignment.assignmentName}
                            </div>
                            {/* Assignment type label - black text, white background, black border */}
                            <span className="text-xs px-2 py-0.5 border border-black bg-white text-black rounded">
                              {assignmentType.charAt(0) + assignmentType.slice(1).toLowerCase()}
                            </span>
                          </div>
                          {/* Assignment description or due date */}
                          {assignment.assignmentDescription ? (
                            <p className="text-sm text-muted-foreground">
                              {stripHtml(assignment.assignmentDescription)}
                            </p>
                          ) : (
                            <p
                              className={cn(
                                'text-sm',
                                isOverdue(assignment.dueDate)
                                  ? 'text-others-red font-medium'
                                  : 'text-muted-foreground'
                              )}
                            >
                              Due: {format(new Date(assignment.dueDate), 'MM/dd/yyyy h:mm a')}
                            </p>
                          )}
                          {/* Show due date if description exists */}
                          {assignment.assignmentDescription && (
                            <p
                              className={cn(
                                'text-sm mt-1',
                                isOverdue(assignment.dueDate)
                                  ? 'text-others-red font-medium'
                                  : 'text-muted-foreground'
                              )}
                            >
                              Due: {format(new Date(assignment.dueDate), 'MM/dd/yyyy h:mm a')}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Right side: Status button or lock icon */}
                      <div className="flex-shrink-0 ml-4 pr-8 w-32 flex items-center justify-center">
                        {showLockIcon ? (
                          <Lock className="h-5 w-5 text-gray-700" />
                        ) : canOpenAssignment ? (
                          <button
                            className="w-full px-4 py-2 rounded text-white text-sm font-medium transition-colors whitespace-nowrap text-center flex items-center justify-center"
                            style={{
                              backgroundColor: statusButtonInfo.backgroundColor
                            }}
                            onClick={(e) => {
                              // Try to navigate to assignment page (for LESSON/ESSAY types)
                              const navigated = handleAssignmentNavigation(
                                assignmentType,
                                assignment.id,
                                e,
                                true
                              )
                              if (navigated) {
                                return
                              }
                              // If navigation wasn't handled, trigger the assignment dialog
                              const triggerButton = document.querySelector(
                                `button[data-assignment-id="${assignment.id}"][data-tab-id="${tabId}"]`
                              ) as HTMLButtonElement
                              if (triggerButton) {
                                triggerButton.click()
                              }
                            }}
                          >
                            {statusButtonInfo.text}
                          </button>
                        ) : null}
                      </div>

                      {/* Hidden dialog trigger button - programmatically clicked when row is clicked */}
                      {/* Only render if assignment can be opened to avoid accessibility issues and prevent unauthorized API calls */}
                      {canOpenAssignment && (
                        <div
                          key={`assignment-dialog-${assignment.id}-${canOpenAssignment}`}
                          style={{
                            position: 'absolute',
                            left: '-9999px',
                            width: '1px',
                            height: '1px',
                            overflow: 'hidden'
                          }}
                        >
                          <Component
                            data={assignment}
                            triggerButton={
                              <button
                                type="button"
                                data-assignment-id={assignment.id}
                                data-tab-id={tabId}
                                tabIndex={-1}
                              />
                            }
                            canOpen={canOpenAssignment && isActiveTab}
                          />
                        </div>
                      )}
                    </div>
                  )
                }

                // Render Assignments tab layout with 5 columns
                // Get assignment progress - use submissionStatusType like before subscription branch
                const assignmentProgress =
                  assignment.assignmentStatus?.submissionStatusType?.submissionStatusTypeName ||
                  null

                return (
                  <div
                    key={assignment.id}
                    className={cn(
                      'p-4 pl-12 relative grid grid-cols-5 gap-4 items-center',
                      canOpenAssignment
                        ? 'hover:bg-gray-100 cursor-pointer'
                        : 'opacity-60 cursor-not-allowed'
                    )}
                    style={!canOpenAssignment ? { pointerEvents: 'none' } : undefined}
                    onClick={(e) => {
                      // Early return if assignment cannot be opened - prevent any interaction
                      if (!canOpenAssignment) {
                        e.preventDefault()
                        e.stopPropagation()
                        e.nativeEvent.stopImmediatePropagation()
                        return
                      }
                      // Prevent dialog trigger when clicking on interactive elements
                      const target = e.target as HTMLElement
                      if (
                        target.closest('button') ||
                        target.closest('a') ||
                        target.closest('[role="button"]')
                      ) {
                        return
                      }
                      // Try to navigate to assignment page (for LESSON/ESSAY types)
                      const navigated = handleAssignmentNavigation(
                        assignmentType,
                        assignment.id,
                        e,
                        false
                      )
                      if (navigated) {
                        return
                      }
                      // If navigation wasn't handled, open assignment dialog
                      // Programmatically click the hidden trigger button to open assignment dialog
                      // Only trigger the button in the active tab to prevent duplicate dialogs
                      const triggerButton = document.querySelector(
                        `button[data-assignment-id="${assignment.id}"][data-tab-id="${tabId}"]`
                      ) as HTMLButtonElement
                      if (triggerButton) {
                        triggerButton.click()
                      }
                    }}
                    onMouseDown={(e) => {
                      // Also prevent on mousedown to catch it earlier
                      if (!canOpenAssignment) {
                        e.preventDefault()
                        e.stopPropagation()
                        e.nativeEvent.stopImmediatePropagation()
                      }
                    }}
                  >
                    {/* Column 1: Assignment Name */}
                    <div className="flex flex-col">
                      <div className="font-semibold text-primary">{assignment.assignmentName}</div>
                      {canOpenAssignment && assignmentType !== 'LESSON' && (
                        <div className="text-sm font-normal text-gray-500 mt-1">
                          {round}/{assignment.maxRounds} Rounds
                        </div>
                      )}
                    </div>

                    {/* Column 2: Assignment Type */}
                    <div className="flex justify-start">
                      <Badge variant={getBadgeVariant(assignmentType)} size="table">
                        {assignmentType.toLowerCase()}
                      </Badge>
                    </div>

                    {/* Column 3: Assignment Status */}
                    <div className="flex justify-start">
                      {canOpenAssignment &&
                        (assignment.assignmentStatus?.assignmentOverallStatusType ? (
                          <Badge
                            variant={getBadgeVariant(
                              assignment.assignmentStatus.assignmentOverallStatusType.displayText
                            )}
                            size="table"
                          >
                            {assignment.assignmentStatus.assignmentOverallStatusType.displayText}
                          </Badge>
                        ) : (
                          <span className="text-sm text-muted-foreground">-</span>
                        ))}
                    </div>

                    {/* Column 4: Assignment Progress */}
                    <div className="flex justify-start">
                      {canOpenAssignment && assignmentProgress ? (
                        <Badge variant={getBadgeVariant(assignmentProgress)} size="table">
                          {assignmentProgress.toLowerCase()}
                        </Badge>
                      ) : (
                        <span className="text-sm text-muted-foreground">
                          {canOpenAssignment ? 'N/A' : '-'}
                        </span>
                      )}
                    </div>

                    {/* Column 5: Due Date with navigation button */}
                    <div className="flex items-center justify-start gap-2">
                      {canOpenAssignment && (
                        <>
                          <div className="flex flex-col items-start">
                            <span className="text-sm text-muted-foreground">
                              {format(new Date(assignment.dueDate), 'MM/dd/yyyy')}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {format(new Date(assignment.dueDate), 'h:mm a')}
                            </span>
                          </div>
                          <button
                            className="w-8 h-8 rounded-full bg-purple-600 hover:bg-purple-700 flex items-center justify-center text-white transition-colors"
                            onClick={(e) => {
                              // Try to navigate to assignment page (for LESSON/ESSAY types)
                              const navigated = handleAssignmentNavigation(
                                assignmentType,
                                assignment.id,
                                e,
                                true
                              )
                              if (navigated) {
                                return
                              }
                              // If navigation wasn't handled, trigger the assignment dialog
                              const triggerButton = document.querySelector(
                                `button[data-assignment-id="${assignment.id}"][data-tab-id="${tabId}"]`
                              ) as HTMLButtonElement
                              if (triggerButton) {
                                triggerButton.click()
                              }
                            }}
                            aria-label="View assignment"
                          >
                            {/* <ArrowRight size={16} /> */}
                          </button>
                        </>
                      )}
                    </div>
                    {/* Lock icon overlay for non-free assignments in subscription classes */}
                    {!canOpenAssignment && (
                      <div
                        className="absolute inset-0 flex items-center justify-end pr-4 bg-white/50 z-10"
                        aria-label="Assignment locked - subscription required"
                      >
                        <div className="flex flex-col items-center gap-2">
                          <Lock className="h-8 w-8 text-yellow-500" />
                          <span className="text-sm text-gray-500 font-medium">Locked</span>
                        </div>
                      </div>
                    )}
                    {/* Hidden dialog trigger button - programmatically clicked when row is clicked */}
                    {/* Only render if assignment can be opened to avoid accessibility issues and prevent unauthorized API calls */}
                    {canOpenAssignment && (
                      <div
                        key={`assignment-dialog-${assignment.id}-${canOpenAssignment}`}
                        style={{
                          position: 'absolute',
                          left: '-9999px',
                          width: '1px',
                          height: '1px',
                          overflow: 'hidden'
                        }}
                      >
                        <Component
                          data={assignment}
                          triggerButton={
                            <button
                              type="button"
                              data-assignment-id={assignment.id}
                              data-tab-id={tabId}
                              tabIndex={-1}
                            />
                          }
                          canOpen={canOpenAssignment && isActiveTab}
                        />
                      </div>
                    )}
                  </div>
                )
              })}
            </>
          )}
        </div>
      )}
    </div>
  )
}
