import { useState, useEffect, useMemo, useRef } from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { createStudentEssayFormSchema } from '../schemas'
import { useFormData } from '@/components/common/form/dialog-form/form-data-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData } from '../../types'
import { SubmissionDto } from '@/services/LetterlyApi'
import { FORM_FIELD } from '../consts'
import { ensureValidContent } from '@/components/common/editor/utils/ensureValidContent'
import { useSubmitStudentEssay } from './useSubmitStudentEssay'
import { cleanSlateDocument } from '../utils/cleanSlateDocument'
import { FormTextEditorRef } from '@/components/common/form/components/form-text-editor'

export const useDraftForm = (initialData: SubmissionDto) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { dataContext, setDataContext, setEditorRef } = useFormData<
    SubmissionDto & { formState?: any }
  >()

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
  const { autosaveContent } = currentDraft

  // Find feedback for the previous round
  // @ts-expect-error -- api type issue
  const previousRound = (initialData?.submissionType?.round || 1) - 1
  const previousFeedback = lastFeedbackContextData.find(
    // @ts-expect-error -- api type issue
    (item) => item.submissionType?.round === previousRound
  )
  const { autosaveContent: feedbackAutosaveContent } = previousFeedback || {}

  const getInitialContent = () => {
    // Case 1: when we want to display only what we send as a student
    if (closed) {
      return ensureValidContent(autosaveContent)
    }

    // Case 2: when we already have some content (we saved something - we want to display the current content from this draft)
    if (autosaveContent && autosaveContent.length > 0) {
      return ensureValidContent(autosaveContent)
    }

    // Case 3: at the beginning -- when we create a new draft, the API returns autosaveContent as null, so we can set initialData as feedbackAutosaveContent with comments removed (-- because Coach can edit the content we want to directly process on the edited one)
    // @ts-expect-error -- api return Descedant[] - not string
    return ensureValidContent(cleanSlateDocument(feedbackAutosaveContent))
  }

  const savedFormState = contextSubmission?.formState

  // Create dynamic schema based on assignment word limits
  const dynamicSchema = useMemo(() => {
    return createStudentEssayFormSchema({
      essayWordLimitMin: dialogData.essayWordLimitMin,
      essayWordLimitMax: dialogData.essayWordLimitMax
    })
  }, [dialogData.essayWordLimitMin, dialogData.essayWordLimitMax])

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: savedFormState || {
        [FORM_FIELD.STUDENT_ESSAY]: getInitialContent()
      }
    },
    dynamicSchema
  )

  // save formState in context
  useEffect(() => {
    if (closed || !setDataContext) {
      return
    }

    const subscription = form.watch((formValues) => {
      setDataContext((prevContext) => {
        if (!prevContext) return prevContext
        return prevContext.map((item) =>
          item.id === submissionResponse.id ? { ...item, formState: formValues } : item
        )
      })
    })

    return () => subscription.unsubscribe()
  }, [closed, form, submissionResponse.id, setDataContext])

  const editorRef = useRef<FormTextEditorRef>(null)

  // Register this editor ref in the context so it can be accessed by submission handler
  useEffect(() => {
    if (editorRef && setEditorRef) {
      setEditorRef(initialData.id, editorRef as any)
    }
  }, [initialData.id, setEditorRef])

  const onSubmit = useSubmitStudentEssay(
    form,
    id,
    classTopic?.id || 0,
    Number(classData?.id || 0),
    setSubmissionResponse,
    editorRef,
    initialData.id
  )

  return {
    form,
    submissionResponse,
    closed,
    onSubmit,
    editorRef
  }
}
