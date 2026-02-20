'use client'

import React from 'react'
import { AssignmentDto } from '@/services/LetterlyApi'
import DetailsRow from '@/components/common/form/dialog-form/partials/details-row'
import { format } from 'date-fns'

interface AssignmentDetailsProps {
  assignment: AssignmentDto
}

/**
 * Shared assignment details component for all assignment types
 * Displays lesson, status, rounds, and date information
 */
export const AssignmentDetails: React.FC<AssignmentDetailsProps> = ({ assignment }) => {
  // Extract data matching the useStepDetails hook logic
  const { createdAt, dueDate, assignmentStatus, maxRounds, classTopic } = assignment || {}

  const { latestSubmission, latestFeedback, submissionStatusType, assignmentOverallStatusType } =
    assignmentStatus || {}

  const feedbackDue = latestFeedback?.feedbackDue ?? null
  const submissionAt = latestSubmission?.submissionAt ?? null

  // @ts-expect-error API error
  const roundSubmission = latestSubmission?.submissionType?.round ?? 0
  // @ts-expect-error API error
  const roundFeedback = latestFeedback?.submissionType?.round ?? 0
  const round = Math.max(roundSubmission, roundFeedback, 1)

  // Extract assignmentOverallStatusDisplayText matching the hook
  // If assignmentStatus is null/undefined, treat as "Not Started" (backend convention)
  const assignmentOverallStatusDisplayText =
    assignmentOverallStatusType?.displayText || (!assignmentStatus ? 'Not Started' : null)

  const statusStyles = {
    ...(submissionStatusType?.boxColor && {
      backgroundColor: submissionStatusType.boxColor
    }),
    ...(submissionStatusType?.textColor && { color: submissionStatusType.textColor })
  }

  // Always show Lesson, even if classTopic is missing
  // Show Status - use "Not Started" as default if assignmentStatus is null
  // Show Rounds if maxRounds exists (always show, even if 0)

  // Check if this is a lesson type assignment
  const isLessonType = assignment?.assignmentType?.assignmentType?.toUpperCase() === 'LESSON'

  // For lesson type: display only Lesson, Status, and Assignment date
  if (isLessonType) {
    return (
      <div className="flex flex-nowrap gap-4 overflow-x-auto items-center">
        <DetailsRow label="Lesson" value={classTopic?.title || 'N/A'} />
        {assignmentOverallStatusDisplayText ? (
          <DetailsRow
            label="Status"
            value={assignmentOverallStatusDisplayText.toLowerCase()}
            type="badge"
            styles={statusStyles}
          />
        ) : null}
        {createdAt ? (
          <DetailsRow
            label="Assignment date"
            value={format(new Date(createdAt), 'MM/dd/yyyy h:mm a')}
          />
        ) : null}
      </div>
    )
  }

  // For other assignment types: display in two rows (original layout)
  return (
    <>
      <div className="flex flex-wrap gap-4">
        <DetailsRow label="Lesson" value={classTopic?.title || 'N/A'} />
        {assignmentOverallStatusDisplayText ? (
          <DetailsRow
            label="Status"
            value={assignmentOverallStatusDisplayText.toLowerCase()}
            type="badge"
            styles={statusStyles}
          />
        ) : null}
        {maxRounds != null ? (
          <DetailsRow label="Rounds" value={`${round} out of ${maxRounds}`} />
        ) : null}
      </div>
      <div className="flex flex-wrap gap-4 mt-2">
        {/* TODO: which date it is in API? */}
        {createdAt ? (
          <DetailsRow
            label="Assignment date"
            value={format(new Date(createdAt), 'MM/dd/yyyy h:mm a')}
          />
        ) : null}
        {/* Assignment Due date should only show for bootcamp classes (not subscription programs) */}
        {dueDate && !assignment.isSubscriptionProgram ? (
          <DetailsRow
            label="Assignment Due date"
            value={format(new Date(dueDate), 'MM/dd/yyyy h:mm a')}
          />
        ) : null}
        {feedbackDue ? (
          <DetailsRow
            label="Feedback date"
            value={format(new Date(feedbackDue), 'MM/dd/yyyy h:mm a')}
          />
        ) : null}
        {submissionAt ? (
          <DetailsRow
            label="Last submission date"
            value={format(new Date(submissionAt), 'MM/dd/yyyy h:mm a')}
          />
        ) : null}
      </div>
    </>
  )
}
