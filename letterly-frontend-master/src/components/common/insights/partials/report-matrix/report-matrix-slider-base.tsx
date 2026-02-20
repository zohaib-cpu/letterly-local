import React from 'react'
import { ViewError } from '@/components/common/view-error/view-error'
import { ViewLoadingInsightsMatrix } from '@/components/common/view-loading/view-loading-insights-matrix'
import { useInsightsContext } from '../../context/context/insights-context'
import type { DateMark } from '../../types'
import { transformForMatrixView } from '../../utils/transform-for-matrix-view'
import { MatrixBox } from './matrix-box'
import { UseQueryResult } from '@tanstack/react-query'
import { CoachInsightsMatrixModel } from '@/services/models/CoachInsightsMatrixModel'
import { StudentInsightsMatrixModel } from '@/services/models/StudentInsightsMatrixModel'

type MatrixModel = CoachInsightsMatrixModel | StudentInsightsMatrixModel

interface ReportMatrixSliderBaseProps<T extends MatrixModel> {
  selectedMark: DateMark
  hideEmptyValues: boolean
  matrixData: UseQueryResult<T, unknown>
}

export const ReportMatrixSliderBase = <T extends MatrixModel>({
  selectedMark,
  hideEmptyValues,
  matrixData: { data, isPending, error, isError }
}: ReportMatrixSliderBaseProps<T>) => {
  const { insightsDataPeriod } = useInsightsContext()

  if (!insightsDataPeriod?.startDate || !insightsDataPeriod?.endDate) {
    return <ViewError error={new Error('Date range is not properly defined')} />
  }

  if (isPending) {
    return <ViewLoadingInsightsMatrix />
  }
  if (isError) {
    return <ViewError error={error instanceof Error ? error : new Error('Unknown error')} />
  }

  const groupData = transformForMatrixView(
    // @ts-expect-error -- prawdopodobnie zle w api oznaczone!
    data?.classificationGroups || [],
    data?.divisions || [],
    selectedMark,
    { hideEmptyValues }
  )

  return (
    <React.Fragment>
      {groupData.map((classificationGroup, groupIndex) => (
        <div key={groupIndex} className="mb-8">
          <div className="flex flex-nowrap">
            <div className="w-1/4 text-gray-500 font-bold text-xs pr-4 flex-shrink-0">
              {classificationGroup.classificationGroup}
            </div>
            <div className="w-3/4 flex flex-wrap -mx-1">
              {classificationGroup.knowledgePoints.map((skill, skillIndex) => (
                <div
                  key={skillIndex}
                  className="p-1 flex-grow-0 flex-shrink-0"
                  style={{ flexBasis: 'calc(14.28% - 0.5rem)' }}
                >
                  <MatrixBox skill={skill} />
                </div>
              ))}
            </div>
          </div>
          {groupIndex < groupData.length - 1 && (
            <div className="border-b border-gray-300 my-4"></div>
          )}
        </div>
      ))}
    </React.Fragment>
  )
}
