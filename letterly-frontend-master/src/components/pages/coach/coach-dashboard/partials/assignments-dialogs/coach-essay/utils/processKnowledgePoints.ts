import { SubmissionDto } from '@/services/LetterlyApi'
import { FEEDBACK_SOURCE_IDS } from '../../types'

export const processKnowledgePoints = (
  feedbackKnowledgePoints: SubmissionDto['feedbackKnowledgePoints']
) => {
  if (!feedbackKnowledgePoints) return []

  const uniquePoints = new Map()

  feedbackKnowledgePoints.forEach((fkp) => {
    const knowledgePointId = fkp.knowledgePoint.id
    const source = fkp.feedbackKnowledgePointSource?.id || FEEDBACK_SOURCE_IDS.AI

    if (!uniquePoints.has(knowledgePointId)) {
      uniquePoints.set(knowledgePointId, {
        knowledgePointId,
        grade: fkp.grade,
        feedbackKnowledgePointSource: source
      })
    } else {
      const existing = uniquePoints.get(knowledgePointId)
      if (source === FEEDBACK_SOURCE_IDS.COACH || existing.source !== FEEDBACK_SOURCE_IDS.COACH) {
        uniquePoints.set(knowledgePointId, {
          knowledgePointId,
          grade: fkp.grade,
          feedbackKnowledgePointSource: source
        })
      }
    }
  })

  return Array.from(uniquePoints.values())
}
