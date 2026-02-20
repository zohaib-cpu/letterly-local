'use client'

import { TableAssignments } from './partials/table-assignments'
import React from 'react'
import { FiltersDashboardHeader } from '@/components/pages/coach/coach-dashboard/partials/filters-dashboard-header'
import { CoachGreeting } from '@/components/pages/coach/coach-dashboard/partials/coach-greeting'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { URL_PARAMS } from '@/data/url-params'

export const CoachDashboard: React.FC = () => {
  const filterProps = useFiltersContext({
    ignoredParams: [URL_PARAMS.STUDENT_ID, URL_PARAMS.ASSIGNMENT_ID]
  })

  return (
    <section>
      <CoachGreeting />
      <FiltersDashboardHeader {...filterProps} />
      <TableAssignments {...filterProps} />
    </section>
  )
}
