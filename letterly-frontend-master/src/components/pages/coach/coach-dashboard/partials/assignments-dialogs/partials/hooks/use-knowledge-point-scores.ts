import { useFieldArray, useFormContext } from 'react-hook-form'
import { useMemo } from 'react'
import { FORM_FIELD } from '../../coach-essay/consts'
import { KnowledgePointDto } from '@/services/LetterlyApi'
import { GroupedScores, KnowledgePointScoreField } from '../../types'
import { SCORE_VALUES } from '../knowledge-score-item'

export const useKnowledgePointScores = (mergedGlobalKnowledgePoints: KnowledgePointDto[]) => {
  const { control, setValue, unregister, watch } = useFormContext<{
    [FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES]: KnowledgePointScoreField[]
  }>()

  const { fields, append, remove, update } = useFieldArray<{
    [FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES]: KnowledgePointScoreField[]
  }>({
    control,
    name: FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES
  })

  const watchedScores = watch(FORM_FIELD.COACH_KNOWLEDGE_POINTS_SCORES)

  const availableKnowledgePoints = useMemo(() => {
    const usedKnowledgePointIds = new Set(fields.map((field) => field.knowledgePointId))
    return mergedGlobalKnowledgePoints.filter(
      (point) => !usedKnowledgePointIds.has(point.id.toString())
    )
  }, [mergedGlobalKnowledgePoints, fields])

  const groupedScores = useMemo(() => {
    const grouped: GroupedScores = {
      'Skills student excelled in:': {},
      'Skills student to work on:': {}
    }

    const scoresToUse = watchedScores && Array.isArray(watchedScores) ? watchedScores : fields

    scoresToUse.forEach((field) => {
      const knowledgePoint = mergedGlobalKnowledgePoints.find(
        (kp) => kp.id.toString() === field.knowledgePointId
      )
      if (knowledgePoint) {
        const group =
          field.grade > SCORE_VALUES / 2
            ? 'Skills student excelled in:'
            : 'Skills student to work on:'
        const classification =
          knowledgePoint.knowledgePointClassification.knowledgePointClassificationName

        if (!grouped[group][classification]) {
          grouped[group][classification] = []
        }
        grouped[group][classification].push(field)
      }
    })

    return grouped
  }, [watchedScores, mergedGlobalKnowledgePoints, fields])

  return {
    fields,
    append,
    remove,
    update,
    setValue,
    unregister,
    availableKnowledgePoints,
    groupedScores
  }
}
