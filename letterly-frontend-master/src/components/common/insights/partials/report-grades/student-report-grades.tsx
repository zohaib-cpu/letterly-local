import { useOrganization } from '@/hooks/useOrganization'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'
import { ReportGradesBase } from './report-grades-base'
import { useInsightsContext } from '../../context/context/insights-context'
import { StudentInsightsRubricsModel } from '@/services/models/StudentInsightsRubricsModel'
import { useStudentInsightsRubrics } from '@/services/query/useStudentInsightsRubrics'
import { getValidDate } from '../../utils/utils'
import { formatTimezoneDate } from '@/utils/format-timezone-date'

export const StudentReportGrades: React.FC = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { insightsDataPeriod, insightsClasses } = useInsightsContext()

  const queryParams = {
    classIds: insightsClasses,
    dateFrom: formatTimezoneDate(getValidDate(insightsDataPeriod?.startDate), false),
    dateTo: formatTimezoneDate(getValidDate(insightsDataPeriod?.endDate), true)
  }

  const rubricsData = useStudentInsightsRubrics([
    organization,
    queryParams,
    { headers: parentHeaders }
  ])

  return <ReportGradesBase<StudentInsightsRubricsModel> rubricsData={rubricsData} />
}
