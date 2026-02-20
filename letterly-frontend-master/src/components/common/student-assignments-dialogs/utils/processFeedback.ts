import { AssignmentDto, FeedbackKnowledgePointDto, KnowledgePointDto } from '@/services/LetterlyApi'

type ProcessedFeedback = {
  strong: {
    [classificationCode: string]: {
      name: string
      feedbacks: FeedbackKnowledgePointDto[]
    }
  }
  weak: {
    [classificationCode: string]: {
      name: string
      feedbacks: FeedbackKnowledgePointDto[]
    }
  }
}

type Classifications = {
  [code: string]: {
    name: string
    knowledgePoints: { [id: string]: KnowledgePointDto }
  }
}

const groupFeedbacks = (
  feedbacks: FeedbackKnowledgePointDto[] | undefined,
  classifications: Classifications
): ProcessedFeedback => {
  const result: ProcessedFeedback = {
    strong: {},
    weak: {}
  }

  if (!feedbacks) return result

  feedbacks.forEach((feedback) => {
    const knowledgePointId = feedback.knowledgePoint.id
    const grade = typeof feedback.grade === 'number' ? feedback.grade : parseInt(feedback.grade, 10)
    const strengthGroup = grade > 5 ? 'strong' : 'weak'

    for (const [classificationCode, classificationData] of Object.entries(classifications)) {
      if (classificationData.knowledgePoints[knowledgePointId]) {
        if (!result[strengthGroup][classificationCode]) {
          result[strengthGroup][classificationCode] = {
            name: classificationData.name,
            feedbacks: []
          }
        }
        result[strengthGroup][classificationCode].feedbacks.push(feedback)
        break
      }
    }
  })

  return result
}

const createClassifications = (
  knowledgePointsData: AssignmentDto['knowledgePointsGroups']
): Classifications => {
  if (!Array.isArray(knowledgePointsData)) {
    return {}
  }

  const classifications: Classifications = {}

  knowledgePointsData.forEach((classification) => {
    const knowledgePoints: { [id: string]: KnowledgePointDto } = {}

    classification.knowledgePoints.forEach((kp: KnowledgePointDto) => {
      knowledgePoints[kp.id] = kp
    })

    classifications[classification.code] = {
      name: classification.knowledgePointClassificationName,
      knowledgePoints: knowledgePoints
    }
  })

  return classifications
}

export const processFeedback = (
  feedbackData: FeedbackKnowledgePointDto[] | undefined,
  knowledgePointsData: AssignmentDto['knowledgePointsGroups']
): ProcessedFeedback => {
  const classifications = createClassifications(knowledgePointsData)

  return groupFeedbacks(feedbackData, classifications)
}
