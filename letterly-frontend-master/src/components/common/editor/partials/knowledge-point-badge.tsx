import { Badge } from '@/components/ui/badge'
import { KnowledgePointDto } from '@/services/LetterlyApi'

export const KnowledgePointBadge = ({
  knowledgePoints,
  pointId,
  knowledgePoint
}: {
  knowledgePoints?: KnowledgePointDto[] | null | undefined
  pointId?: string | null | undefined
  knowledgePoint?: any // Enhanced backend data
}) => {
  // Use enhanced backend data if available, fallback to lookup for compatibility
  const point =
    knowledgePoint ||
    (knowledgePoints && Array.isArray(knowledgePoints) && pointId
      ? knowledgePoints.find((p) => p?.id?.toString() === pointId.toString())
      : null)

  if (!point) {
    return null
  }

  // Additional safety check for nested properties
  if (!point.knowledgePointClassification?.knowledgePointClassificationName) {
    return null
  }

  return (
    <Badge size="table" className="normal-case" variant="default">
      {point.knowledgePointName ||
        point.knowledgePointClassification.knowledgePointClassificationName}
    </Badge>
  )
}
