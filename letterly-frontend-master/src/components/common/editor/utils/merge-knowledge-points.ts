import { KnowledgePointDto, KnowledgePointGroupedDto } from '@/services/LetterlyApi'

export const mergeKnowledgePoints = (
  knowledgePoints: KnowledgePointGroupedDto | KnowledgePointGroupedDto[]
): KnowledgePointDto[] => {
  // Handle both array and object formats
  const groups = Array.isArray(knowledgePoints) ? knowledgePoints : Object.values(knowledgePoints)

  return groups.flatMap((group) => {
    const classificationInfo = {
      id: group.id,
      code: group.code,
      knowledgePointClassificationName: group.knowledgePointClassificationName
    }

    // Handle both array and object formats for knowledgePoints
    const points = Array.isArray(group.knowledgePoints)
      ? group.knowledgePoints
      : Object.values(group.knowledgePoints)

    return points.map((point: KnowledgePointDto) => ({
      ...point,
      knowledgePointClassification: classificationInfo
    }))
  })
}
