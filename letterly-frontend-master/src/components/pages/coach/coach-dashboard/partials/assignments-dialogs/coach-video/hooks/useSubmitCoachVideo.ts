import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { useSubmitSubmission } from '@/services/mutation/useSubmitSubmission'
import { useUpdateSubmission } from '@/services/mutation/useUpdateSubmission'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from 'utils/catch-axios-error'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { SubmissionDto } from '@/services/LetterlyApi'
import { VideoAssignmentsData } from '@/components/common/student-assignments-dialogs/types'
import { FORM_FIELD } from '../../coach-worksheet/consts'
import { matchScoresToFeedbacks } from '../../utils/matchScoresToFeedbacks'
import { KnowledgePointScores, KnowledgePointsMap } from '../../types'

// Form data interface for video coach submission
export interface CoachVideoFormData {
  [FORM_FIELD.COACH_SKILLS]: any[]
  [FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES]: KnowledgePointScores[]
  [FORM_FIELD.COACH_KNOWLEDGE_POINTS]: KnowledgePointsMap
  [FORM_FIELD.PLAGIARISM_DETECTED]: boolean
  [FORM_FIELD.PLAGIARIZED_DATE]?: string
  [FORM_FIELD.FEEDBACK_COMPLETE]: boolean
  recommendedForPublication: boolean
  readyToBePublishedAt?: string
  feedbackText?: string
  internalNotes?: string
}

export const useSubmitCoachVideo = (
  formReturn: UseFormReturn<CoachVideoFormData>,
  assignmentId: number,
  classTopicId: number,
  classId: number,
  studentId: number,
  setLocalSubmission: (submission: SubmissionDto) => void
) => {
  const submitCoachVideo = useSubmitSubmission()
  const updateCoachVideo = useUpdateSubmission()
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData, shouldCloseDialogRef } = useDialogContext<VideoAssignmentsData>()

  const handleSubmit: SubmitHandler<CoachVideoFormData> = async (formData, event) => {
    const {
      [FORM_FIELD.COACH_SKILLS]: skills,
      [FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES]: knowledgePointScores,
      [FORM_FIELD.COACH_KNOWLEDGE_POINTS]: knowledgePoints,
      [FORM_FIELD.FEEDBACK_COMPLETE]: feedbackComplete,
      [FORM_FIELD.PLAGIARISM_DETECTED]: plagiarismDetected,
      [FORM_FIELD.PLAGIARIZED_DATE]: plagiarizedDate,
      recommendedForPublication,
      readyToBePublishedAt,
      feedbackText,
      internalNotes
    } = formData
    const isUpdate = (event?.nativeEvent as SubmitEvent)?.submitter?.id === 'update'

    const matchedKnowledgePoints = matchScoresToFeedbacks(
      knowledgePointScores || [],
      knowledgePoints
    )

    // Get latest submission ID for comments
    const latestSubmissionId = dialogData?.assignmentStatus?.latestSubmission?.id

    try {
      if (isUpdate) {
        await updateCoachVideo.mutateAsync(
          [
            organization,
            classId,
            classTopicId,
            assignmentId,
            {
              // @ts-expect-error API parity with essay
              feedbackGrades: [skills],
              // @ts-expect-error API parity with essay
              knowledgePoints: [matchedKnowledgePoints],
              feedbackComplete: feedbackComplete,
              plagiarized: plagiarismDetected,
              ...(plagiarizedDate && { plagiarizedDate }),
              readyToBePublished: recommendedForPublication,
              ...(readyToBePublishedAt && { readyToBePublishedAt }),
              ...(feedbackText && { feedbackText }),
              ...(internalNotes && { internalNotes })
            },
            {
              studentId: studentId
            }
          ],
          {
            onSuccess: (data) => {
              setLocalSubmission(data.data)
              addSuccessToast(`Video assignment has been successfully updated.`)
              if (shouldCloseDialogRef.current) {
                handleClose()
              }
            },
            onError: (error) => {
              addErrorToast(catchAxiosError(error))
              if (shouldCloseDialogRef.current) {
                shouldCloseDialogRef.current = false
              }
            }
          }
        )
      } else {
        await submitCoachVideo.mutateAsync(
          [
            organization,
            classId,
            classTopicId,
            assignmentId,
            {
              // @ts-expect-error API parity with essay
              feedbackGrades: [skills],
              // @ts-expect-error API parity with essay
              knowledgePoints: [matchedKnowledgePoints],
              feedbackComplete: feedbackComplete,
              plagiarized: plagiarismDetected,
              ...(plagiarizedDate && { plagiarizedDate }),
              readyToBePublished: recommendedForPublication,
              ...(readyToBePublishedAt && { readyToBePublishedAt }),
              ...(feedbackText && { feedbackText }),
              ...(internalNotes && { internalNotes })
            },
            {
              studentId: studentId
            }
          ],
          {
            onSuccess: async (data) => {
              setLocalSubmission(data.data)
              addSuccessToast(`Video assignment has been successfully submitted.`)

              // Invalidate relevant queries
              queryClient.invalidateQueries({ queryKey: ['coach-global-assignments'] })
              queryClient.invalidateQueries({ queryKey: ['submissions-for-assignment'] })
              queryClient.invalidateQueries({ queryKey: ['video-comments'] })
              queryClient.invalidateQueries({ queryKey: ['assignments'] })
              queryClient.invalidateQueries({ queryKey: ['assignment-details'] })

              // Close dialog after successful submission
              handleClose()
            },
            onError: (error) => {
              addErrorToast(catchAxiosError(error))
            }
          }
        )
      }
    } catch (error) {
      formReturn.setError('root.serverError', {
        message: catchAxiosError(error)
      })
    }
  }

  return handleSubmit
}
