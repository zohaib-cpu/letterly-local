import React from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { queryClient } from '@/lib/query-client'
import { useSubmitSubmission } from '@/services/mutation/useSubmitSubmission'
import { useUpdateSubmission } from '@/services/mutation/useUpdateSubmission'
import { StudentEssayFormData } from '@/components/common/student-assignments-dialogs/student-essay/types'
import { SubmitHandler, UseFormReturn } from 'react-hook-form'
import { catchAxiosError } from 'utils/catch-axios-error'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { useDocxHandler } from '@/hooks/useDocxGeneration'
import { SubmissionDto } from '@/services/LetterlyApi'
import { useFormData } from '@/components/common/form/dialog-form/form-data-provider'
import { extractTextFromSlate } from '@/components/common/form/dialog-form/utils/extract-text-from-slate'
import { WORD_SPLIT_REGEX } from '@/components/common/student-assignments-dialogs/student-essay/consts'
import { AssignmentsData } from '@/components/common/student-assignments-dialogs/types'
import {
  generateErrorMessage,
  getWordLimits
} from '@/components/common/student-assignments-dialogs/student-essay/schemas'

export const useSubmitStudentEssay = (
  formReturn: UseFormReturn<StudentEssayFormData>,
  assignmentId: number,
  classTopicId: number,
  classId: number,
  setLocalSubmission: (submission: SubmissionDto) => void,
  editorRef?: React.RefObject<{ getValue: () => any }>,
  submissionId?: number
) => {
  const submitStudentEssay = useSubmitSubmission()
  const updateStudentEssay = useUpdateSubmission()
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, shouldCloseDialogRef, dialogData } = useDialogContext<AssignmentsData>()
  const { handleGenerate } = useDocxHandler()

  const { dataContext, getEditorRef } = useFormData<SubmissionDto>()

  const handleSubmit: SubmitHandler<StudentEssayFormData> = async (formData, event) => {
    // Get the latest value directly from the editor
    // First try to get from the current submission's editor ref
    let essay: any = null
    let usedRef: React.RefObject<{ getValue: () => any }> | undefined = editorRef

    // If we have submissionId, try to get the ref from context (in case this is not the active tab)
    if (submissionId && getEditorRef) {
      const contextRef = getEditorRef(submissionId)
      if (contextRef) {
        usedRef = contextRef
      }
    }

    // Try to get value from the most recent/latest draft round
    // Find the latest draft submission (highest round number)
    if (!essay && dataContext) {
      const draftSubmissions = dataContext.filter(
        (item: SubmissionDto) =>
          // @ts-expect-error -- api
          item.submissionType?.submissionTypeUsageType?.submissionTypeUsageName === 'DRAFT'
      )

      if (draftSubmissions.length > 0) {
        // Sort by round number (highest first)
        const sortedDrafts = [...draftSubmissions].sort((a, b) => {
          // @ts-expect-error -- api type issue
          const roundA = a.submissionType?.round || 0
          // @ts-expect-error -- api type issue
          const roundB = b.submissionType?.round || 0
          return roundB - roundA
        })

        // Try to get value from the latest draft's editor
        const latestDraft = sortedDrafts[0]
        if (latestDraft && getEditorRef) {
          const latestRef = getEditorRef(latestDraft.id)
          if (latestRef?.current) {
            try {
              const editorValue = latestRef.current.getValue()
              if (editorValue && Array.isArray(editorValue) && editorValue.length > 0) {
                essay = editorValue
                usedRef = latestRef
              }
            } catch (error) {
              console.warn('Failed to get value from latest draft editor ref:', error)
            }
          }
        }
      }
    }

    // Fallback to current editor ref if available
    if (!essay && usedRef?.current) {
      try {
        const editorValue = usedRef.current.getValue()
        if (editorValue && Array.isArray(editorValue) && editorValue.length > 0) {
          essay = editorValue
        }
      } catch (error) {
        console.warn('Failed to get value from editor ref:', error)
      }
    }

    // Fallback to form values if editor ref didn't provide a value
    if (!essay) {
      await formReturn.trigger()
      const latestFormData = formReturn.getValues()
      essay = latestFormData.essay || formData.essay
    } else {
      // Update the form with the value we got from editor to keep it in sync
      formReturn.setValue('essay', essay, { shouldDirty: true, shouldValidate: false })
    }

    // Debug logging to help diagnose the issue
    console.log('Submitting essay:', {
      hasEssay: !!essay,
      essayLength: Array.isArray(essay) ? essay.length : 'not array',
      essayType: typeof essay,
      fromEditorRef: usedRef?.current ? 'yes' : 'no',
      fromLatestDraft: essay && usedRef !== editorRef ? 'yes' : 'no',
      submissionId,
      formDataEssay: !!formData.essay
    })

    const isUpdate = (event?.nativeEvent as SubmitEvent).submitter?.id === 'update'

    if (!essay || (Array.isArray(essay) && essay.length === 0)) {
      formReturn.setError('essay', {
        type: 'manual',
        message: 'Essay content is required'
      })
      return
    }

    // Enforce word count limits only on final submit (not on "Save work"/update)
    if (!isUpdate) {
      const { essayWordLimitMin, essayWordLimitMax } = dialogData as any
      const { min, max } = getWordLimits({ essayWordLimitMin, essayWordLimitMax })

      if (min !== null || max !== null) {
        const extractedText = extractTextFromSlate(essay as any)
        const words = extractedText.trim().split(WORD_SPLIT_REGEX).filter(Boolean)
        const wordCount = words.length

        if ((min !== null && wordCount < min) || (max !== null && wordCount > max)) {
          const errorMessage = generateErrorMessage(min, max)
          formReturn.setError('essay', {
            type: 'manual',
            message: errorMessage
          })
          return
        }
      }
    }

    try {
      if (isUpdate) {
        await updateStudentEssay.mutateAsync(
          [
            organization,
            classId,
            classTopicId,
            assignmentId,
            {
              autosaveContent: [essay]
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
        // TODO: nie testowane - SPRAWDZ!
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
              files: [file]
            }
          ],
          {
            onSuccess: () => {
              // TODO: jak zamykamy to zbedne moze byz invalided submissions
              // queryClient.invalidateQueries({ queryKey: ['submissions-for-assignment'] })
              queryClient.invalidateQueries({ queryKey: ['student-assignments'] })
              queryClient.invalidateQueries({ queryKey: ['student-global-assignments'] })
              queryClient.invalidateQueries({ queryKey: ['student-class-topics'] })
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
