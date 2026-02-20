import { MatrixKnowledgePointDto } from '@/services/LetterlyApi'
import { format } from 'date-fns'

interface SelectedMark {
  date: string
  rangeEndDate: string
  isActive: boolean
}

export interface MatrixKnowledgePointType extends Omit<MatrixKnowledgePointDto, 'percentage'> {
  percentage: number | null
  knowledgePointName: string
}

interface KnowledgePointDefinition {
  knowledgePointId: number
  knowledgePointName: string
}

interface ClassificationGroupDefinition {
  classificationGroupId: string
  classificationGroupName: string
  knowledgePoints: KnowledgePointDefinition[]
}

interface MatrixData {
  matrix: {
    classificationGroupId: string
    knowledgePoints: MatrixKnowledgePointDto[]
  }[]
  startDate: string
  endDate: string
}

interface ClassificationGroupOutput {
  classificationGroup: string
  classificationGroupId: string
  knowledgePoints: MatrixKnowledgePointType[]
}

interface TransformForMatrixViewOptions {
  hideEmptyValues?: boolean
}

function findMatrixDataForMark(
  matrixData: MatrixData[],
  selectedMark: SelectedMark
): MatrixData | undefined {
  return matrixData.find((data) => {
    const selectedDate = selectedMark?.date ? new Date(selectedMark.date) : new Date(data.startDate)

    const dateToCompare =
      selectedMark?.date !== selectedMark?.rangeEndDate
        ? new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate())
        : selectedDate

    return format(new Date(data.startDate), 'yyyy-MM-dd') === format(dateToCompare, 'yyyy-MM-dd')
  })
}

const createEmptyKnowledgePoint = (point: KnowledgePointDefinition): MatrixKnowledgePointType => ({
  knowledgePointId: point.knowledgePointId,
  knowledgePointName: point.knowledgePointName,
  percentage: null,
  textColor: '',
  boxColor: '',
  dulled: false,
  lastPracticed: ''
})

export function transformForMatrixView(
  classification: ClassificationGroupDefinition[],
  matrixData: MatrixData[],
  selectedMark: SelectedMark,
  options: TransformForMatrixViewOptions = {}
): ClassificationGroupOutput[] {
  const { hideEmptyValues = false } = options

  // find property data for current active slide
  const relevantMatrixData = findMatrixDataForMark(matrixData, selectedMark)

  if (!relevantMatrixData) {
    if (hideEmptyValues) {
      // when we have switch to hide empty ones
      return classification
        .map((group) => ({
          classificationGroup: group.classificationGroupName,
          classificationGroupId: group.classificationGroupId,
          knowledgePoints: group.knowledgePoints
            .map(createEmptyKnowledgePoint)
            .filter((point) => point.percentage !== null)
        }))
        .filter((group) => group.knowledgePoints.length > 0)
    }

    // default for empty ones - when we should include them
    return classification.map((group) => ({
      classificationGroup: group.classificationGroupName,
      classificationGroupId: group.classificationGroupId,
      knowledgePoints: group.knowledgePoints.map(createEmptyKnowledgePoint)
    }))
  }

  const transformedGroups = classification.map((group) => {
    const matrixGroup = relevantMatrixData.matrix.find(
      (g) => g.classificationGroupId === group.classificationGroupId
    )

    let knowledgePoints = group.knowledgePoints.map((point) => {
      const matrixPoint = matrixGroup?.knowledgePoints.find(
        (p) => p.knowledgePointId === point.knowledgePointId
      )

      if (!matrixPoint) {
        return createEmptyKnowledgePoint(point)
      }

      return {
        ...matrixPoint,
        knowledgePointName: point.knowledgePointName,
        percentage: matrixPoint.percentage ?? null
      }
    })

    if (hideEmptyValues) {
      knowledgePoints = knowledgePoints.filter((point) => point.percentage !== null)
    }

    return {
      classificationGroup: group.classificationGroupName,
      classificationGroupId: group.classificationGroupId,
      knowledgePoints
    }
  })

  if (hideEmptyValues) {
    return transformedGroups.filter((group) => group.knowledgePoints.length > 0)
  }

  return transformedGroups
}
