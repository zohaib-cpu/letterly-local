import { KnowledgePointDto } from '@/services/LetterlyApi'
import { FEEDBACK_SOURCE_IDS } from '../../types'

/**
 * Creates default knowledge points from global knowledge points
 * when there are no existing feedback knowledge points.
 * This matches the behavior of essay submissions where default
 * knowledge points are created on the frontend.
 */
export const createDefaultKnowledgePoints = (
  mergedGlobalKnowledgePoints: KnowledgePointDto[]
): Array<{
  knowledgePointId: string
  grade: number
  feedbackKnowledgePointSource: number
}> => {
  if (!mergedGlobalKnowledgePoints || mergedGlobalKnowledgePoints.length === 0) {
    return []
  }

  return mergedGlobalKnowledgePoints.map((kp) => ({
    knowledgePointId: kp.id.toString(),
    grade: 0,
    feedbackKnowledgePointSource: FEEDBACK_SOURCE_IDS.COACH
  }))
}
