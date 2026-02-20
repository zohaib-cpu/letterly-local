import { useOrganization } from '@/hooks/useOrganization'
import { DateMark } from '../../types'
import { useInsightsContext } from '../../context/context/insights-context'
import { getValidDate } from '../../utils/utils'
import { useCoachInsightsMatrix } from '@/services/query/useCoachInsightsMatrix'
import { ReportMatrixSliderBase } from './report-matrix-slider-base'
import { formatTimezoneDate } from '@/utils/format-timezone-date'

export const CoachReportMatrixSlider = ({
  selectedMark,
  hideEmptyValues
}: {
  selectedMark: DateMark
  hideEmptyValues: boolean
}) => {
  const { organization } = useOrganization()
  const { insightsClasses, insightsStudents, insightsDataPeriod } = useInsightsContext()

  const queryParams = {
    dateFrom: formatTimezoneDate(getValidDate(insightsDataPeriod?.startDate), false),
    dateTo: formatTimezoneDate(getValidDate(insightsDataPeriod?.endDate), true),
    classIds: insightsClasses,
    studentIds: insightsStudents
  }

  const matrixData = useCoachInsightsMatrix([organization, queryParams], {
    enabled: Boolean(insightsDataPeriod?.startDate && insightsDataPeriod?.endDate)
  })

  return (
    <ReportMatrixSliderBase
      selectedMark={selectedMark}
      hideEmptyValues={hideEmptyValues}
      matrixData={matrixData}
    />
  )
}
