import { UpsertFeedbackKnowledgePointDto } from '@/services/LetterlyApi'
import {
  FEEDBACK_SOURCE_IDS,
  KnowledgePointFeedback,
  KnowledgePointScores,
  KnowledgePointsMap
} from '../types'

export const matchScoresToFeedbacks = (
  grades: KnowledgePointScores[],
  feedbacks?: KnowledgePointsMap
): UpsertFeedbackKnowledgePointDto[] => {
  const scoreMap = new Map(
    grades.map((item) => [
      item.knowledgePointId,
      {
        grade: item.grade,
        source: item.feedbackKnowledgePointSource || FEEDBACK_SOURCE_IDS.AI
      }
    ])
  )
  const result = new Map<number, UpsertFeedbackKnowledgePointDto>()

  console.log('!!!', feedbacks)

  // Handle feedbacks if they exist
  if (feedbacks) {
    Object.values(feedbacks as Record<string, KnowledgePointFeedback>).forEach((feedback) => {
      const scoreData = scoreMap.get(feedback.knowledgePoint)
      if (scoreData) {
        result.set(feedback.knowledgePoint, {
          knowledgePoint: feedback.knowledgePoint,
          feedback: feedback.feedback,
          grade: scoreData.grade,
          sequenceOfText: feedback.sequenceOfText || '',
          feedbackKnowledgePointSource: scoreData.source,
          paragraphNumber: 0
        })
      }
    })
  }

  // Add entries for scores without feedback
  scoreMap.forEach((scoreData, knowledgePointId) => {
    if (!result.has(knowledgePointId)) {
      result.set(knowledgePointId, {
        knowledgePoint: knowledgePointId,
        feedback: '',
        grade: scoreData.grade,
        feedbackKnowledgePointSource: scoreData.source,
        sequenceOfText: '',
        paragraphNumber: 0
      })
    }
  })

  return Array.from(result.values())
}
