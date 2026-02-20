import { useState, useEffect, useMemo } from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { createStudentVideoFormSchema } from '../schemas'
import { useFormData } from '@/components/common/form/dialog-form/form-data-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'
import { SubmissionDto } from '@/services/LetterlyApi'
import { useSubmitStudentVideo } from './useSubmitStudentVideo'

export const useVideoDraftForm = (initialData: SubmissionDto) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { dataContext, setDataContext } = useFormData<SubmissionDto & { formState?: any }>()

  const contextSubmission = dataContext?.find((item) => item.id === initialData.id)
  const [submissionResponse, setSubmissionResponse] = useState<SubmissionDto>(
    contextSubmission || initialData
  )

  const { id, classTopic, class: classData } = dialogData
  const { closed } = submissionResponse

  useEffect(() => {
    if (submissionResponse && setDataContext) {
      setDataContext((prevContext) => {
        if (!prevContext) return prevContext

        return prevContext.map((item) =>
          item.id === submissionResponse.id
            ? { ...submissionResponse, formState: item.formState }
            : item
        )
      })
    }
  }, [submissionResponse, setDataContext])

  const lastDraftContextData = useMemo(() => {
    return (
      (dataContext || [])
        .filter(
          (item: SubmissionDto) =>
            // @ts-expect-error -- api
            item.submissionType?.submissionTypeUsageType?.submissionTypeUsageName !== 'FEEDBACK'
        )
        // @ts-expect-error -- api type issue
        .sort((a, b) => a.submissionType.round - b.submissionType.round)
    ) // Sort by round number instead of reversing
  }, [dataContext])

  const lastFeedbackContextData = useMemo(() => {
    return (dataContext || [])
      .filter(
        (item: SubmissionDto) =>
          // @ts-expect-error -- api
          item.submissionType?.submissionTypeUsageType?.submissionTypeUsageName === 'FEEDBACK'
      )
      .toReversed()
  }, [dataContext])

  // Find the correct draft by matching the exact submission ID, not by array index
  const currentDraft =
    lastDraftContextData.find((item) => item.id === initialData.id) || initialData

  // Find feedback for the previous round
  // @ts-expect-error -- api type issue
  const previousRound = (initialData?.submissionType?.round || 1) - 1
  const previousFeedback = lastFeedbackContextData.find(
    // @ts-expect-error -- api type issue
    (item) => item.submissionType?.round === previousRound
  )

  const getInitialContent = () => {
    // For video assignments, we don't have text content like essays
    // Instead, we'll manage video data through the dialog context
    return null
  }

  const form = useFormWithSchema(
    {
      defaultValues: {
        video: getInitialContent()
      }
    },
    createStudentVideoFormSchema()
  )

  // Auto-save functionality for video assignments
  useEffect(() => {
    if (closed) return

    const subscription = form.watch((value) => {
      if (setDataContext) {
        setDataContext((prevContext) => {
          if (!prevContext) return prevContext

          return prevContext.map((item) =>
            item.id === submissionResponse.id ? { ...item, formState: value } : item
          )
        })
      }
    })

    return () => subscription.unsubscribe()
  }, [closed, form, submissionResponse.id, setDataContext])

  const onSubmit = useSubmitStudentVideo(
    form,
    id,
    classTopic?.id || 0,
    Number(classData?.id || 0),
    setSubmissionResponse,
    submissionResponse
  )

  return {
    form,
    submissionResponse,
    closed,
    onSubmit,
    currentDraft,
    previousFeedback
  }
}
