import { useOrganization } from '@/hooks/useOrganization'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'
import { DateMark } from '../../types'
import { useInsightsContext } from '../../context/context/insights-context'
import { getValidDate } from '../../utils/utils'
import { ReportMatrixSliderBase } from './report-matrix-slider-base'
import { useStudentInsightsMatrix } from '@/services/query/useStudentInsightsMatrix'
import { formatTimezoneDate } from '@/utils/format-timezone-date'

export const StudentReportMatrixSlider = ({
  selectedMark,
  hideEmptyValues
}: {
  selectedMark: DateMark
  hideEmptyValues: boolean
}) => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { insightsClasses, insightsDataPeriod } = useInsightsContext()

  const queryParams = {
    dateFrom: formatTimezoneDate(getValidDate(insightsDataPeriod?.startDate), false),
    dateTo: formatTimezoneDate(getValidDate(insightsDataPeriod?.endDate), true),
    classIds: insightsClasses
  }

  const matrixData = useStudentInsightsMatrix(
    [organization, queryParams, { headers: parentHeaders }],
    {
      enabled: Boolean(insightsDataPeriod?.startDate && insightsDataPeriod?.endDate)
    }
  )

  return (
    <ReportMatrixSliderBase
      selectedMark={selectedMark}
      hideEmptyValues={hideEmptyValues}
      matrixData={matrixData}
    />
  )
}
