import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { useSubmitSubmission } from '@/services/mutation/useSubmitSubmission'
import { useUpdateSubmission } from '@/services/mutation/useUpdateSubmission'
import { CoachEssayFormData } from '../types'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from 'utils/catch-axios-error'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { useDocxHandler } from '@/hooks/useDocxGeneration'
import { matchScoresToFeedbacks } from '../../utils/matchScoresToFeedbacks'
import { SubmissionDto } from '@/services/LetterlyApi'

export const useSubmitCoachEssay = (
  formReturn: UseFormReturn<CoachEssayFormData>,
  assignmentId: number,
  classTopicId: number,
  classId: number,
  studentId: number,
  setLocalSubmission: (submission: SubmissionDto) => void
) => {
  const submitStudentEssay = useSubmitSubmission()
  const updateStudentEssay = useUpdateSubmission()
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, shouldCloseDialogRef } = useDialogContext()
  const { handleGenerate } = useDocxHandler()

  const handleSubmit: SubmitHandler<CoachEssayFormData> = async (formData, event) => {
    const {
      essay,
      knowledgePoints,
      knowledgePointScores,
      skills,
      feedbackComplete,
      plagiarismDetected,
      plagiarizedDate,
      recommendedForPublication,
      readyToBePublishedAt
    } = formData
    const isUpdate = (event?.nativeEvent as SubmitEvent)?.submitter?.id === 'update'

    const matchedKnowledgePoints = matchScoresToFeedbacks(
      knowledgePointScores || [],
      knowledgePoints
    )

    try {
      if (isUpdate) {
        await updateStudentEssay.mutateAsync(
          [
            organization,
            classId,
            classTopicId,
            assignmentId,
            {
              autosaveContent: [essay],
              // @ts-expect-error - TODO: obadac to - musimy opakować ale co z typami
              feedbackGrades: [skills],
              // @ts-expect-error - TODO: obadac to - musimy opakować ale co z typami
              knowledgePoints: [matchedKnowledgePoints],
              feedbackComplete: feedbackComplete,
              plagiarized: plagiarismDetected,
              ...(plagiarizedDate && { plagiarizedDate }),
              readyToBePublished: recommendedForPublication,
              ...(readyToBePublishedAt && { readyToBePublishedAt })
            },
            {
              studentId: studentId
            }
          ],
          {
            onSuccess: (data) => {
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
        const { blob, filename } = await handleGenerate(essay, `essay-${assignmentId}.docx`)

        if (!blob) {
          throw new Error('Failed to generate document file')
        }

        const file = new File([blob], filename, {
          type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        })

        if (file.size === 0) {
          throw new Error('Generated file is empty')
        }

        await submitStudentEssay.mutateAsync(
          [
            organization,
            classId,
            classTopicId,
            assignmentId,
            {
              autosaveContent: [essay],
              // @ts-expect-error TODO: typy?
              feedbackGrades: [skills],
              // @ts-expect-error TODO: typy?
              knowledgePoints: [matchedKnowledgePoints],
              feedbackComplete: feedbackComplete,
              plagiarized: plagiarismDetected,
              ...(plagiarizedDate && { plagiarizedDate }),
              readyToBePublished: recommendedForPublication,
              ...(readyToBePublishedAt && { readyToBePublishedAt }),
              files: [file]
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
