import { FeedbackKnowledgePointDto } from '@/services/LetterlyApi'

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

/**
 * Processes feedback knowledge points for admin modal display.
 * Unlike processFeedback, this function shows ALL knowledge points
 * regardless of whether they exist in global classifications.
 *
 * This ensures admins can see complete feedback data including
 * knowledge points that may not be in the current assignment's
 * global knowledge point classifications.
 */
export const processAdminFeedback = (
  feedbackData: FeedbackKnowledgePointDto[] | undefined,
  globalKnowledgePoints?: any
): ProcessedFeedback => {
  // Defensive: Validate input parameters
  if (!Array.isArray(feedbackData)) {
    console.warn('processAdminFeedback: feedbackData is not an array', feedbackData)
    return { strong: {}, weak: {} }
  }

  if (feedbackData.length === 0) {
    return { strong: {}, weak: {} }
  }

  const result: ProcessedFeedback = {
    strong: {},
    weak: {}
  }

  // Create a lookup map for global knowledge points to get classification info with defensive checks
  const globalKpLookup: { [id: string]: any } = {}
  try {
    if (globalKnowledgePoints && Array.isArray(globalKnowledgePoints)) {
      globalKnowledgePoints.forEach((classification: any, classIndex: number) => {
        // Defensive: Validate classification structure
        if (!classification || typeof classification !== 'object') {
          console.warn(
            `processAdminFeedback: Invalid classification at index ${classIndex}`,
            classification
          )
          return
        }

        if (Array.isArray(classification.knowledgePoints)) {
          classification.knowledgePoints.forEach((kp: any, kpIndex: number) => {
            // Defensive: Validate knowledge point structure
            if (!kp || typeof kp !== 'object') {
              console.warn(
                `processAdminFeedback: Invalid knowledge point at classification ${classIndex}, index ${kpIndex}`,
                kp
              )
              return
            }

            if (
              (typeof kp.id === 'string' || typeof kp.id === 'number') &&
              (typeof classification.id === 'string' || typeof classification.id === 'number') &&
              typeof classification.knowledgePointClassificationName === 'string' &&
              classification.knowledgePointClassificationName.trim()
            ) {
              try {
                globalKpLookup[String(kp.id)] = {
                  classification: {
                    id: classification.id,
                    name: classification.knowledgePointClassificationName.trim().substring(0, 500)
                  }
                }
              } catch (error) {
                console.error(
                  `processAdminFeedback: Error adding knowledge point to lookup at classification ${classIndex}, index ${kpIndex}`,
                  error,
                  kp
                )
              }
            }
          })
        }
      })
    }
  } catch (error) {
    console.error('processAdminFeedback: Error creating global knowledge points lookup', error)
  }

  // Deduplicate feedback data by knowledge point ID, keeping the best grade for each
  const deduplicatedFeedback = new Map<string, FeedbackKnowledgePointDto>()

  feedbackData.forEach((feedback, index) => {
    // Defensive: Validate feedback structure
    if (!feedback || typeof feedback !== 'object') {
      console.warn(`processAdminFeedback: Invalid feedback at index ${index}`, feedback)
      return
    }

    const knowledgePointId = feedback.knowledgePoint?.id?.toString()
    if (!knowledgePointId) {
      console.warn(`processAdminFeedback: Missing knowledge point ID at index ${index}`, feedback)
      return
    }

    // Parse grade for comparison
    let currentGrade = 0
    if (typeof feedback.grade === 'number') {
      currentGrade = Math.max(0, Math.min(10, feedback.grade))
    } else if (typeof feedback.grade === 'string') {
      const parsedGrade = parseInt(feedback.grade, 10)
      currentGrade = isNaN(parsedGrade) ? 0 : Math.max(0, Math.min(10, parsedGrade))
    }

    // Check if we already have this knowledge point
    const existing = deduplicatedFeedback.get(knowledgePointId)
    if (!existing) {
      // First time seeing this knowledge point
      deduplicatedFeedback.set(knowledgePointId, feedback)
    } else {
      // We have a duplicate, keep the one with the higher grade
      let existingGrade = 0
      if (typeof existing.grade === 'number') {
        existingGrade = Math.max(0, Math.min(10, existing.grade))
      } else if (typeof existing.grade === 'string') {
        const parsedGrade = parseInt(existing.grade, 10)
        existingGrade = isNaN(parsedGrade) ? 0 : Math.max(0, Math.min(10, parsedGrade))
      }

      if (currentGrade > existingGrade) {
        deduplicatedFeedback.set(knowledgePointId, feedback)
        console.log(
          `processAdminFeedback: Replaced duplicate knowledge point ${knowledgePointId} (${existing.knowledgePoint?.knowledgePointName}) with higher grade: ${existingGrade} -> ${currentGrade}`
        )
      } else {
        console.log(
          `processAdminFeedback: Kept existing knowledge point ${knowledgePointId} (${existing.knowledgePoint?.knowledgePointName}) with higher grade: ${existingGrade} vs ${currentGrade}`
        )
      }
    }
  })

  // Process deduplicated feedback
  Array.from(deduplicatedFeedback.values()).forEach((feedback, index) => {
    // Defensive: Safely parse grade with validation
    let grade = 0
    if (typeof feedback.grade === 'number') {
      grade = Math.max(0, Math.min(10, feedback.grade)) // Clamp between 0-10
    } else if (typeof feedback.grade === 'string') {
      const parsedGrade = parseInt(feedback.grade, 10)
      grade = isNaN(parsedGrade) ? 0 : Math.max(0, Math.min(10, parsedGrade))
    }

    // Determine strength group based on grade and feedback type
    const strengthGroup = (() => {
      try {
        // For STRENGTH feedback type, use grade-based logic (matches backend: > 5)
        if (feedback.feedbackType?.feedbackType === 'STRENGTH') {
          return grade > 5 ? 'strong' : 'weak'
        }

        // For COACH_FEEDBACK, default to weak unless explicitly positive grade
        if (feedback.feedbackType?.feedbackType === 'COACH_FEEDBACK') {
          return grade > 6 ? 'strong' : 'weak' // Slightly higher threshold for coach feedback
        }

        // Default grade-based logic for all other types (matches backend: > 5)
        return grade > 5 ? 'strong' : 'weak'
      } catch (error) {
        console.error(
          `processAdminFeedback: Error determining strength group for feedback at index ${index}`,
          error,
          feedback
        )
        return 'weak' // Safe default
      }
    })()

    // Try to get classification from the feedback knowledge point first with defensive checks
    let classificationName: string
    let classificationCode: string

    try {
      // Defensive: Validate feedback knowledge point structure
      classificationName =
        feedback.knowledgePoint?.knowledgePointClassification?.knowledgePointClassificationName
      classificationCode = feedback.knowledgePoint?.knowledgePointClassification?.id?.toString()

      // Defensive: Validate and sanitize classification data
      if (typeof classificationName !== 'string' || !classificationName.trim()) {
        classificationName = ''
      } else {
        classificationName = classificationName.trim().substring(0, 500) // Sanitize and limit length
      }

      if (typeof classificationCode !== 'string' || !classificationCode.trim()) {
        classificationCode = ''
      }

      // If not available in feedback, try to get from global knowledge points
      if (
        !classificationName &&
        feedback.knowledgePoint?.id &&
        globalKpLookup &&
        typeof globalKpLookup === 'object' &&
        globalKpLookup[feedback.knowledgePoint.id]
      ) {
        const globalKp = globalKpLookup[feedback.knowledgePoint.id]

        // Defensive: Validate global knowledge point structure
        if (globalKp && typeof globalKp === 'object' && globalKp.classification) {
          if (
            typeof globalKp.classification.name === 'string' &&
            globalKp.classification.name.trim()
          ) {
            classificationName = globalKp.classification.name.trim().substring(0, 500)
          }
          if (
            typeof globalKp.classification.id === 'string' ||
            typeof globalKp.classification.id === 'number'
          ) {
            classificationCode = String(globalKp.classification.id)
          }
        }
      }

      // Final fallback to "Other Knowledge Points"
      if (!classificationName) {
        classificationName = 'Other Knowledge Points'
        classificationCode = 'unclassified'
      }
    } catch (error) {
      console.error(
        `processAdminFeedback: Error processing classification for feedback at index ${index}`,
        error,
        feedback
      )
      classificationName = 'Other Knowledge Points'
      classificationCode = 'unclassified'
    }

    try {
      // Defensive: Validate result structure and strength group
      if (!result || typeof result !== 'object') {
        console.error(`processAdminFeedback: Invalid result structure at index ${index}`)
        return
      }

      if (!result[strengthGroup] || typeof result[strengthGroup] !== 'object') {
        console.error(
          `processAdminFeedback: Invalid strength group "${strengthGroup}" at index ${index}`
        )
        return
      }

      // Initialize classification group if it doesn't exist
      if (!result[strengthGroup][classificationCode]) {
        result[strengthGroup][classificationCode] = {
          name: classificationName,
          feedbacks: []
        }
      }

      // Defensive: Validate feedbacks array
      if (!Array.isArray(result[strengthGroup][classificationCode].feedbacks)) {
        result[strengthGroup][classificationCode].feedbacks = []
      }

      // Add the feedback to the appropriate group with validation
      if (feedback && typeof feedback === 'object') {
        result[strengthGroup][classificationCode].feedbacks.push(feedback)
      } else {
        console.warn(`processAdminFeedback: Invalid feedback object at index ${index}`, feedback)
      }
    } catch (error) {
      console.error(
        `processAdminFeedback: Error adding feedback to result at index ${index}`,
        error,
        feedback
      )
    }
  })

  return result
}
