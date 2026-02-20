'use client'

import { InsightsContextProvider } from '../../../common/insights/context/context/insights-context'
import { useScope } from '@/hooks/useScope'
import {
  BannerInsights,
  ReportBoxes,
  ReportGrades,
  ReportMatrix
} from '../../../common/insights/partials'
import { FiltersPeriod } from '../../../common/insights/partials/filters-period'

export const SharedInsights = () => {
  const { isCoachScope } = useScope()

  return (
    <InsightsContextProvider withStudents={isCoachScope}>
      <BannerInsights />
      <FiltersPeriod />
      <ReportBoxes />
      <ReportGrades />
      <ReportMatrix />
    </InsightsContextProvider>
  )
}
