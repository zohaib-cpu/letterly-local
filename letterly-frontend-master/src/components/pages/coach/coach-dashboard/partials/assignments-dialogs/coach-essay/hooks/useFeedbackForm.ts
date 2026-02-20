import { useEffect, useState } from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { COACH_ESSAY_FORM_SCHEMA } from '../schemas'
import { useFormData } from '@/components/common/form/dialog-form/form-data-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { AssignmentsData, FEEDBACK_SOURCE_IDS, KnowledgePointScores } from '../../types'
import { FeedbackKnowledgePointDto, SubmissionDto } from '@/services/LetterlyApi'
import { FORM_FIELD } from '../consts'
import { ensureValidContent } from '@/components/common/editor/utils/ensureValidContent'
import { getSkillsDefaultValues } from '../../utils/getSkillsDefaultValues'
import { processKnowledgePoints } from '../utils/processKnowledgePoints'
import { useSubmitCoachEssay } from '../hooks/useSubmitCoachEssay'

export const useFeedbackForm = (initialData: SubmissionDto) => {
  const { dialogData } = useDialogContext<AssignmentsData>()
  const { dataContext, setDataContext } = useFormData<SubmissionDto & { formState?: any }>()

  const contextSubmission = dataContext?.find((item) => item.id === initialData.id)
  const [submissionResponse, setSubmissionResponse] = useState<SubmissionDto>(
    contextSubmission || initialData
  )

  const { id, classTopic, class: classData, rubricTypes, assignmentStatus, maxRounds } = dialogData

  const {
    autosaveContent,
    closed,
    feedbackKnowledgePoints,
    feedbackGrades,
    plagiarized,
    feedbackComplete,
    readyToBePublished,
    plagiarizedDate,
    readyToBePublishedAt
  } = submissionResponse

  const { user, latestFeedback } = assignmentStatus
  // @ts-expect-error - api type
  const currentRound = latestFeedback?.submissionType?.round

  // Handle AI retry results
  useEffect(() => {
    if (dialogData?.retryFlags && dialogData?.retryResult) {
      const { retryFlags, retryResult } = dialogData
      const aiResponseData = retryResult

      if (retryFlags.clearAll) {
        // Clear all progress and update with new AI data
        handleClearAllUpdate(aiResponseData)
      } else if (retryFlags.preserveCoach) {
        // Keep coach data, update only AI parts
        handlePreserveCoachUpdate(aiResponseData)
      }
    }
  }, [dialogData?.retryFlags, dialogData?.retryResult])

  const handleClearAllUpdate = (aiResponseData: FeedbackKnowledgePointDto[]) => {
    const newKnowledgePointsScores = processKnowledgePoints(aiResponseData)
    form.setValue(FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES, newKnowledgePointsScores)

    setSubmissionResponse((prev) => ({
      ...prev,
      feedbackKnowledgePoints: aiResponseData || []
    }))
  }

  const handlePreserveCoachUpdate = (aiResponseData: FeedbackKnowledgePointDto[]) => {
    const currentFormScores = form.getValues(FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES) || []

    const coachFormScores = currentFormScores.filter(
      (score: KnowledgePointScores) =>
        Number(score.feedbackKnowledgePointSource) === FEEDBACK_SOURCE_IDS.COACH
    )

    const newAIFormScores = processKnowledgePoints(aiResponseData)

    const coachKnowledgePointIds = new Set(
      coachFormScores.map((score: KnowledgePointScores) => score.knowledgePointId)
    )
    const filteredAIScores = newAIFormScores.filter(
      (score) => !coachKnowledgePointIds.has(score.knowledgePointId)
    )

    const mergedScores = [...coachFormScores, ...filteredAIScores]
    form.setValue(FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES, mergedScores)

    const currentFeedbackKnowledgePoints = submissionResponse.feedbackKnowledgePoints || []
    const coachFeedback = currentFeedbackKnowledgePoints.filter(
      (fkp) => fkp.feedbackKnowledgePointSource?.id === FEEDBACK_SOURCE_IDS.COACH
    )
    const newAIFeedback = (aiResponseData || []).filter(
      (fkp: FeedbackKnowledgePointDto) => !coachKnowledgePointIds.has(fkp.knowledgePoint.id)
    )

    setSubmissionResponse((prev) => ({
      ...prev,
      feedbackKnowledgePoints: [...coachFeedback, ...newAIFeedback]
    }))
  }

  // Update dataContext when submissionResponse changes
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

  const savedFormState = contextSubmission?.formState

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: savedFormState || {
        [FORM_FIELD.COACH_ESSAY]: autosaveContent
          ? ensureValidContent(autosaveContent)
          : ensureValidContent(assignmentStatus.latestSubmission.autosaveContent),
        [FORM_FIELD.COACH_SKILLS]: getSkillsDefaultValues(feedbackGrades, rubricTypes),
        [FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES]: processKnowledgePoints(feedbackKnowledgePoints),
        [FORM_FIELD.COACH_KNOWLEDGE_POINTS]: {},
        [FORM_FIELD.PLAGIARISM_DETECTED]: plagiarized ?? false,
        [FORM_FIELD.PLAGIARIZED_DATE]: plagiarizedDate ?? undefined,
        [FORM_FIELD.FEEDBACK_COMPLETE]: closed
          ? feedbackComplete
          : feedbackComplete === false
            ? maxRounds === currentRound
            : false,
        [FORM_FIELD.RECOMMENDED_FOR_PUBLICATION]: readyToBePublished ?? false,
        [FORM_FIELD.READY_TO_BE_PUBLISHED_AT]: readyToBePublishedAt ?? undefined
      }
    },
    COACH_ESSAY_FORM_SCHEMA
  )

  // Save formState in context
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

  const onSubmit = useSubmitCoachEssay(
    form,
    id,
    classTopic.id,
    classData.id ?? 0,
    user.id,
    setSubmissionResponse
  )

  return {
    form,
    submissionResponse,
    closed,
    feedbackKnowledgePoints: submissionResponse.feedbackKnowledgePoints,
    onSubmit
  }
}
