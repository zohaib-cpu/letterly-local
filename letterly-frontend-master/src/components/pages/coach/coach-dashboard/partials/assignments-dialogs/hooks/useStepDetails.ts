import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../types'

export const useStepsDetails = () => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { createdAt, dueDate, assignmentType, assignmentStatus, maxRounds, classTopic } = dialogData

  const { latestSubmission, latestFeedback, submissionStatusType } = assignmentStatus
  const { submissionStatusTypeName } = submissionStatusType

  const feedbackDue = latestFeedback?.feedbackDue ?? null
  const submissionAt = latestSubmission?.submissionAt ?? null

  // @ts-expect-error API error
  const roundSubmission = latestSubmission?.submissionType?.round ?? 0
  // @ts-expect-error API error
  const roundFeedback = latestFeedback?.submissionType?.round ?? 0
  const round = Math.max(roundSubmission, roundFeedback, 1)

  const statusStyles = {
    ...(submissionStatusType.boxColor && {
      backgroundColor: submissionStatusType.boxColor
    }),
    ...(submissionStatusType.textColor && { color: submissionStatusType.textColor })
  }

  return {
    createdAt,
    dueDate,
    assignmentType,
    submissionStatusTypeName,
    maxRounds,
    round,
    feedbackDue,
    submissionAt,
    classTopic,
    statusStyles
  }
}
