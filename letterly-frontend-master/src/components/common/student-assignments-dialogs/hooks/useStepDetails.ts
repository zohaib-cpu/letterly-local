import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../types'

export const useStepsDetails = () => {
  const { dialogData } = useDialogContext<AssignmentsData>()

  // Defensive programming: handle cases where dialogData might be undefined or incomplete
  const { createdAt, dueDate, assignmentType, assignmentStatus, maxRounds } = dialogData || {}

  const { latestSubmission, latestFeedback, submissionStatusType, assignmentOverallStatusType } =
    assignmentStatus || {}
  const { submissionStatusTypeName } = submissionStatusType || {}

  const feedbackDue = latestFeedback?.feedbackDue ?? null
  const submissionAt = latestSubmission?.submissionAt ?? null

  // @ts-expect-error API error
  const roundSubmission = latestSubmission?.submissionType?.round ?? 0
  // @ts-expect-error API error
  const roundFeedback = latestFeedback?.submissionType?.round ?? 0
  const round = Math.max(roundSubmission, roundFeedback, 1)

  const statusStyles = {
    ...(submissionStatusType?.boxColor && {
      backgroundColor: submissionStatusType.boxColor
    }),
    ...(submissionStatusType?.textColor && { color: submissionStatusType.textColor })
  }

  return {
    createdAt: createdAt || null,
    dueDate: dueDate || null,
    assignmentType: assignmentType || null,
    submissionStatusTypeName: submissionStatusTypeName || null,
    assignmentOverallStatusDisplayText: assignmentOverallStatusType?.displayText || null,
    maxRounds: maxRounds || null,
    round: round || 1,
    feedbackDue: feedbackDue || null,
    submissionAt: submissionAt || null,
    statusStyles: statusStyles || {}
  }
}
