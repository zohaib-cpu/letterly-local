import React from 'react'
import { useOrganization } from '@/hooks/useOrganization'
import { useInsightsContext } from '../../context/context/insights-context'
import { CoachInsightsStatisticsModel } from '@/services/models/CoachInsightsStatisticsModel'
import { ReportBoxesBase } from './report-boxes-base'
import { useCoachInsightsStatistics } from '@/services/query/useCoachInsightsStatistics'
import { getValidDate } from '../../utils/utils'
import { formatTimezoneDate } from '@/utils/format-timezone-date'

export const CoachReportBoxes: React.FC = () => {
  const { organization } = useOrganization()
  const { insightsDataPeriod, insightsClasses, insightsStudents } = useInsightsContext()

  const queryParams = {
    classIds: insightsClasses,
    dateFrom: formatTimezoneDate(getValidDate(insightsDataPeriod?.startDate), false),
    dateTo: formatTimezoneDate(getValidDate(insightsDataPeriod?.endDate), true),
    studentIds: insightsStudents
  }

  const statisticsData = useCoachInsightsStatistics([organization, queryParams])

  return <ReportBoxesBase<CoachInsightsStatisticsModel> statisticsData={statisticsData} />
}
