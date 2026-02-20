'use client'

import { InsightsContextProvider } from '@/components/common/insights/context/context/insights-context'
import { ReportBoxes, ReportGrades, ReportMatrix } from '@/components/common/insights/partials'
import { FiltersPeriod } from '@/components/common/insights/partials/filters-period'

export const InsightsTab = () => {
  return (
    <InsightsContextProvider>
      <FiltersPeriod />
      <ReportBoxes />
      <ReportGrades />
      <ReportMatrix />
    </InsightsContextProvider>
  )
}
