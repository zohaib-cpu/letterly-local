import { useState, useEffect } from 'react'
import { RubricTypeDto, SubmissionDto } from '@/services/LetterlyApi'
import { useFormData } from '@/components/common/form/dialog-form/form-data-provider'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { FORM_FIELD, FORM_FIELD_NAMES } from '../consts'
import { COACH_WORKSHEET_FORM_SCHEMA } from '../schemas'
import { getSkillsDefaultValues } from '../../utils/getSkillsDefaultValues'

export const useFeedbackForm = (
  initialData: SubmissionDto,
  maxRounds: number,
  currentRound: number,
  rubricTypes: RubricTypeDto[]
) => {
  const { dataContext, setDataContext } = useFormData<SubmissionDto & { formState?: any }>()

  // find the most current data from context -- or use props.data if this is the first use
  const contextSubmission = dataContext?.find((item) => item.id === initialData.id)
  const [submission, setSubmission] = useState<SubmissionDto>(contextSubmission || initialData)

  const savedFormState = contextSubmission?.formState

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: savedFormState || {
        [FORM_FIELD.COACH_WORKSHEET]: {
          filesToUpload: [],
          initialFiles: submission.documents.map((file) => file.id),
          filesToRemove: []
        },
        [FORM_FIELD.COACH_SKILLS]: getSkillsDefaultValues(submission.feedbackGrades, rubricTypes),
        [FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES]:
          submission.feedbackKnowledgePoints?.map((fkp) => ({
            [FORM_FIELD_NAMES.KNOWLEDGE_POINT_ID]: fkp.knowledgePoint.id,
            [FORM_FIELD_NAMES.GRADE]: fkp.grade
          })) || [],
        [FORM_FIELD.PLAGIARISM_DETECTED]: submission.plagiarized ?? false,
        [FORM_FIELD.PLAGIARIZED_DATE]: submission.plagiarizedDate ?? undefined,
        [FORM_FIELD.FEEDBACK_COMPLETE]: submission.closed
          ? submission.feedbackComplete
          : submission.feedbackComplete === false
            ? maxRounds === currentRound
            : false
      }
    },
    COACH_WORKSHEET_FORM_SCHEMA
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

  // Filter context for previous submissions
  const previousSubmissions = (dataContext || [])
    .filter(
      (item) =>
        // @ts-expect-error -- types error
        item.submissionType?.submissionTypeUsageType?.submissionTypeUsageName !== 'FEEDBACK'
    )
    .toReversed()

  return {
    form,
    submission,
    setSubmission,
    previousSubmissions,
    contextSubmission
  }
}
