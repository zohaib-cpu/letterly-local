import React from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useParentChildDetails } from '@/hooks/useParentChildDetails'
import { useInsightsContext } from '../../context/context/insights-context'
import { ReportBoxesBase } from './report-boxes-base'
import { StudentInsightsStatisticsModel } from '@/services/models/StudentInsightsStatisticsModel'
import { useStudentInsightsStatistics } from '@/services/query/useStudentInsightsStatistics'
import { getValidDate } from '../../utils/utils'
import { formatTimezoneDate } from '@/utils/format-timezone-date'

export const StudentReportBoxes: React.FC = () => {
  const { organization } = useOrganization()
  const { parentHeaders } = useParentChildDetails()
  const { insightsDataPeriod, insightsClasses } = useInsightsContext()

  const queryParams = {
    classIds: insightsClasses,
    dateFrom: formatTimezoneDate(getValidDate(insightsDataPeriod?.startDate), false),
    dateTo: formatTimezoneDate(getValidDate(insightsDataPeriod?.endDate), true)
  }

  const statisticsData = useStudentInsightsStatistics([
    organization,
    queryParams,
    { headers: parentHeaders }
  ])

  return <ReportBoxesBase<StudentInsightsStatisticsModel> statisticsData={statisticsData} />
}
