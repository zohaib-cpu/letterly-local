import { useEffect, useState, useMemo } from 'react'
import { useFormWithSchema } from '@/components/common/form/hooks/useFormWithSchema'
import { COACH_VIDEO_FORM_SCHEMA } from '../schemas'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { VideoAssignmentsData } from '@/components/common/student-assignments-dialogs/types'
import { SubmissionDto } from '@/services/LetterlyApi'
import { FORM_FIELD } from '../../coach-worksheet/consts'
import { getSkillsDefaultValues } from '../../utils/getSkillsDefaultValues'
import { useSubmitCoachVideo } from './useSubmitCoachVideo'
import { processKnowledgePoints } from '../../coach-essay/utils/processKnowledgePoints'
import { createDefaultKnowledgePoints } from '../utils/createDefaultKnowledgePoints'

export const useFeedbackForm = (initialData: SubmissionDto) => {
  const { dialogData } = useDialogContext<VideoAssignmentsData>()
  const {
    id,
    classTopic,
    class: classData,
    rubricTypes,
    assignmentStatus,
    maxRounds,
    mergedGlobalKnowledgePoints
  } = dialogData

  const {
    closed,
    feedbackGrades,
    feedbackKnowledgePoints,
    plagiarized,
    feedbackComplete,
    readyToBePublished,
    plagiarizedDate,
    readyToBePublishedAt,
    feedbackText,
    internalNotes
  } = initialData

  const { user } = assignmentStatus
  // @ts-expect-error - api type
  const currentRound = assignmentStatus?.latestFeedback?.submissionType?.round

  const [submissionResponse, setSubmissionResponse] = useState<SubmissionDto>(initialData)

  // Update submissionResponse when initialData changes (e.g., when switching between draft and feedback)
  useEffect(() => {
    setSubmissionResponse(initialData)
  }, [
    initialData.id,
    initialData.feedbackText,
    initialData.internalNotes,
    initialData.feedbackGrades
  ])

  // Create knowledge points scores: use existing ones if available, otherwise create defaults from global knowledge points
  const knowledgePointsScores = useMemo(() => {
    const processed = processKnowledgePoints(feedbackKnowledgePoints)
    // If no existing knowledge points, create defaults from global knowledge points (like essay does)
    if (
      processed.length === 0 &&
      mergedGlobalKnowledgePoints &&
      mergedGlobalKnowledgePoints.length > 0
    ) {
      return createDefaultKnowledgePoints(mergedGlobalKnowledgePoints)
    }
    return processed
  }, [feedbackKnowledgePoints, mergedGlobalKnowledgePoints])

  const form = useFormWithSchema(
    {
      mode: 'all',
      defaultValues: {
        [FORM_FIELD.COACH_SKILLS]: getSkillsDefaultValues(feedbackGrades, rubricTypes),
        [FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES]: knowledgePointsScores,
        [FORM_FIELD.COACH_KNOWLEDGE_POINTS]: {},
        [FORM_FIELD.PLAGIARISM_DETECTED]: plagiarized ?? false,
        [FORM_FIELD.PLAGIARIZED_DATE]: plagiarizedDate ?? undefined,
        [FORM_FIELD.FEEDBACK_COMPLETE]: closed
          ? feedbackComplete
          : feedbackComplete === false
            ? maxRounds === currentRound
            : false,
        recommendedForPublication: readyToBePublished ?? false,
        readyToBePublishedAt: readyToBePublishedAt ?? undefined,
        feedbackText: feedbackText ?? undefined,
        internalNotes: internalNotes ?? undefined
      }
    },
    COACH_VIDEO_FORM_SCHEMA
  )

  // Create knowledge points scores for form reset (same logic as initial values)
  const knowledgePointsScoresForReset = useMemo(() => {
    const processed = processKnowledgePoints(submissionResponse?.feedbackKnowledgePoints)
    // If no existing knowledge points, create defaults from global knowledge points (like essay does)
    if (
      processed.length === 0 &&
      mergedGlobalKnowledgePoints &&
      mergedGlobalKnowledgePoints.length > 0
    ) {
      return createDefaultKnowledgePoints(mergedGlobalKnowledgePoints)
    }
    return processed
  }, [submissionResponse?.feedbackKnowledgePoints, mergedGlobalKnowledgePoints])

  // Update form when submission data changes
  useEffect(() => {
    form.reset({
      [FORM_FIELD.COACH_SKILLS]: getSkillsDefaultValues(
        submissionResponse?.feedbackGrades,
        rubricTypes
      ),
      [FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES]: knowledgePointsScoresForReset,
      [FORM_FIELD.COACH_KNOWLEDGE_POINTS]: {},
      [FORM_FIELD.PLAGIARISM_DETECTED]: submissionResponse?.plagiarized ?? false,
      [FORM_FIELD.PLAGIARIZED_DATE]: submissionResponse?.plagiarizedDate ?? undefined,
      [FORM_FIELD.FEEDBACK_COMPLETE]: closed
        ? submissionResponse?.feedbackComplete
        : submissionResponse?.feedbackComplete === false
          ? maxRounds === currentRound
          : false,
      recommendedForPublication: submissionResponse?.readyToBePublished ?? false,
      readyToBePublishedAt: submissionResponse?.readyToBePublishedAt ?? undefined,
      feedbackText: submissionResponse?.feedbackText ?? undefined,
      internalNotes: submissionResponse?.internalNotes ?? undefined
    })
  }, [
    submissionResponse,
    rubricTypes,
    closed,
    maxRounds,
    currentRound,
    form,
    knowledgePointsScoresForReset
  ])

  const onSubmit = useSubmitCoachVideo(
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
    closed: submissionResponse.closed,
    onSubmit
  }
}
