import { useState, useEffect } from 'react'
import { SubmissionDto } from '@/services/LetterlyApi'
import { useFormData } from '@/components/common/form/dialog-form/form-data-provider'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FORM_FIELD } from '../consts'
import { STUDENT_WORKSHEET_FORM_SCHEMA } from '../schemas'

export const useDraftForm = (initialData: SubmissionDto) => {
  const { dataContext, setDataContext } = useFormData<SubmissionDto & { formState?: any }>()

  // find the most current data from context -- or use props.data if this is the first use
  const contextSubmission = dataContext?.find((item) => item.id === initialData.id)
  const [submission, setSubmission] = useState<SubmissionDto>(contextSubmission || initialData)

  const savedFormState = contextSubmission?.formState

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: savedFormState || {
        [FORM_FIELD.STUDENT_WORKSHEET]: {
          filesToUpload: [],
          initialFiles: submission.documents.map((file) => file.id),
          filesToRemove: []
        }
      }
    },
    STUDENT_WORKSHEET_FORM_SCHEMA
  )

  // update dataContext when submissionResponse changes
  useEffect(() => {
    if (submission && setDataContext) {
      setDataContext((prevContext) => {
        if (!prevContext) return prevContext
        return prevContext.map((item) =>
          item.id === submission.id ? { ...submission, formState: item.formState } : item
        )
      })
    }
  }, [submission, setDataContext])

  // save formState in context
  useEffect(() => {
    if (submission.closed || !setDataContext) {
      return
    }

    const subscription = form.watch((formValues) => {
      setDataContext((prevContext) => {
        if (!prevContext) return prevContext
        return prevContext.map((item) =>
          item.id === submission.id ? { ...item, formState: formValues } : item
        )
      })
    })

    return () => subscription.unsubscribe()
  }, [submission.closed, form, submission.id, setDataContext])

  return {
    form,
    submission,
    setSubmission,
    contextSubmission
  }
}
