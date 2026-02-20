import { useOrganization } from '@/hooks/useOrganization'
import { ReportGradesBase } from './report-grades-base'
import { useInsightsContext } from '../../context/context/insights-context'
import { CoachInsightsRubricsModel } from '@/services/models/CoachInsightsRubricsModel'
import { useCoachInsightsRubrics } from '@/services/query/useCoachInsightsRubrics'
import { getValidDate } from '../../utils/utils'
import { formatTimezoneDate } from '@/utils/format-timezone-date'

export const CoachReportGrades: React.FC = () => {
  const { organization } = useOrganization()
  const { insightsDataPeriod, insightsClasses, insightsStudents } = useInsightsContext()

  const queryParams = {
    classIds: insightsClasses,
    dateFrom: formatTimezoneDate(getValidDate(insightsDataPeriod?.startDate), false),
    dateTo: formatTimezoneDate(getValidDate(insightsDataPeriod?.endDate), true),
    studentIds: insightsStudents
  }

  const rubricsData = useCoachInsightsRubrics([organization, queryParams])

  return <ReportGradesBase<CoachInsightsRubricsModel> rubricsData={rubricsData} />
}
