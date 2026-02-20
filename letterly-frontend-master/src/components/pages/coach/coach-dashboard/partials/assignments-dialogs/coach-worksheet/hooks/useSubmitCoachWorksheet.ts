import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { useSubmitSubmission } from '@/services/mutation/useSubmitSubmission'
import { useUpdateSubmission } from '@/services/mutation/useUpdateSubmission'
import { CoachWorksheetFormData } from '../types'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from 'utils/catch-axios-error'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { SubmissionDto } from '@/services/LetterlyApi'
import { matchScoresToFeedbacks } from '../../utils/matchScoresToFeedbacks'

export const useSubmitCoachWorksheet = (
  formReturn: UseFormReturn<CoachWorksheetFormData>,
  assignmentId: number,
  classTopicId: number,
  classId: number,
  studentId: number,
  setLocalSubmission: (submission: SubmissionDto) => void
) => {
  const submitCoachWorksheet = useSubmitSubmission()
  const updateCoachWorksheet = useUpdateSubmission()
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, shouldCloseDialogRef } = useDialogContext()

  const handleSubmit: SubmitHandler<CoachWorksheetFormData> = async (formData, event) => {
    const {
      knowledgePointScores,
      skills,
      feedbackComplete,
      plagiarismDetected,
      plagiarizedDate,
      worksheet
    } = formData
    const isUpdate = (event?.nativeEvent as SubmitEvent)?.submitter?.id === 'update'

    const matchedKnowledgePoints = matchScoresToFeedbacks(knowledgePointScores || [])

    try {
      if (isUpdate) {
        await updateCoachWorksheet.mutateAsync(
          [
            organization,
            classId,
            classTopicId,
            assignmentId,
            {
              files: worksheet.filesToUpload,
              filesToRemove: worksheet.filesToRemove,
              // @ts-expect-error TODO: types?
              feedbackGrades: [skills],
              // @ts-expect-error TODO: types?
              knowledgePoints: [matchedKnowledgePoints],
              feedbackComplete: feedbackComplete,
              plagiarized: plagiarismDetected,
              ...(plagiarizedDate && { plagiarizedDate })
            },
            {
              studentId: studentId
            }
          ],
          {
            onSuccess: (data) => {
              // documents update and clear local documents uploaded (after update document have link)
              setLocalSubmission(data.data)
              addSuccessToast(`Assignment has been successfully updated.`)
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
        await submitCoachWorksheet.mutateAsync(
          [
            organization,
            classId,
            classTopicId,
            assignmentId,
            {
              files: worksheet.filesToUpload,
              filesToRemove: worksheet.filesToRemove,
              // @ts-expect-error TODO: types?
              feedbackGrades: [skills],
              // @ts-expect-error TODO: types?
              knowledgePoints: [matchedKnowledgePoints],
              feedbackComplete: feedbackComplete,
              plagiarized: plagiarismDetected,
              ...(plagiarizedDate && { plagiarizedDate })
            },
            {
              studentId: studentId
            }
          ],
          {
            onSuccess: () => {
              queryClient.invalidateQueries({ queryKey: ['coach-global-assignments'] })
              addSuccessToast(`Assignment has been successfully submitted.`)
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

// TODO: wyswietlianie błedów w comments/scores/grades?
