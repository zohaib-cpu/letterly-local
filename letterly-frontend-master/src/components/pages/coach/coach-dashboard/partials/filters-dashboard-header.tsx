import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FILTERS_DEFINITION } from '@/components/pages/coach/coach-dashboard/consts'
import { AssignmentCalendar } from '@/components/pages/coach/coach-dashboard/partials/assignment-calendar'
import React from 'react'
import { useCoachAssignmentsFilters } from '@/components/pages/coach/coach-dashboard/hooks/useCoachAssignmentsFilters'
import { FiltersContextValue } from '@/context/filters/types'
import { useQueryClient } from '@tanstack/react-query'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useOrganization } from '@/hooks/useOrganization'

export const FiltersDashboardHeader: React.FC<FiltersContextValue> = (props) => {
  const filtersData = useCoachAssignmentsFilters()
  const queryClient = useQueryClient()
  const { organization } = useOrganization()
  const [isRefreshing, setIsRefreshing] = React.useState(false)
  const [lastRefresh, setLastRefresh] = React.useState<number>(0)

  const handleRefresh = async () => {
    // Rate limiting: minimum 2 seconds between refreshes
    const now = Date.now()
    if (isRefreshing || now - lastRefresh < 2000) {
      return
    }

    setLastRefresh(now)
    setIsRefreshing(true)

    try {
      // Invalidate all coach-related assignment queries
      await Promise.all([
        // Main global assignments
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.COACH_GLOBAL_ASSIGNMENTS, organization]
        }),
        // Daily grouped assignments (for calendar/dashboard views)
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.COACH_GLOBAL_ASSIGNMENTS_GROUP_DAILY, organization]
        }),
        // Coach insights that depend on assignment data
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.COACH_INSIGHTS_STATISTICS, organization]
        }),
        // Coach insights matrix
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.COACH_INSIGHTS_MATRIX, organization]
        })
      ])
    } finally {
      setIsRefreshing(false)
    }
  }

  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={filtersData}
      calendarComponent={<AssignmentCalendar numberOfMonths={2} />}
      onRefresh={handleRefresh}
      isRefreshing={isRefreshing}
      {...props}
    />
  )
}
