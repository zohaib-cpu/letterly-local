import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { AssignmentCalendar } from '@/components/pages/student/student-assignments/partials/assignment-calendar'
import React from 'react'
import { useStudentAssignmentFilters } from '@/components/pages/student/student-assignments/hooks/useStudentAssignmentFilters'
import { FILTER_DEFINITION } from '@/components/pages/student/student-assignments/consts'
import { FiltersContextValue } from '@/context/filters/types'
import { useQueryClient } from '@tanstack/react-query'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useOrganization } from '@/hooks/useOrganization'

interface FilterAssignmentsHeaderProps extends FiltersContextValue {
  setIsRefreshing?: (isRefreshing: boolean) => void
}

export const FilterAssignmentsHeader: React.FC<FilterAssignmentsHeaderProps> = (props) => {
  const { setIsRefreshing, ...filterProps } = props
  const filterData = useStudentAssignmentFilters()
  const queryClient = useQueryClient()
  const { organization } = useOrganization()
  const [isRefreshing, setLocalRefreshing] = React.useState(false)
  const [lastRefresh, setLastRefresh] = React.useState<number>(0)

  const handleRefresh = async () => {
    // Rate limiting: minimum 2 seconds between refreshes
    const now = Date.now()
    if (isRefreshing || now - lastRefresh < 2000) {
      return
    }

    setLastRefresh(now)
    setLocalRefreshing(true)
    setIsRefreshing?.(true)

    try {
      // Invalidate all student-related assignment queries
      await Promise.all([
        // Main global assignments
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.STUDENT_GLOBAL_ASSIGNMENTS, organization]
        }),
        // Daily grouped assignments (for calendar views)
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.STUDENT_GLOBAL_ASSIGNMENTS_GROUP_DAILY, organization]
        }),
        // Assignment menu (for counts/badges in navigation)
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.STUDENT_ASSIGNMENTS_MENU, organization]
        }),
        // Calendar data (assignment calendar component)
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.STUDENT_CALENDAR, organization]
        }),
        // Student insights that depend on assignment data
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.STUDENT_INSIGHTS_STATISTICS, organization]
        }),
        // Student insights matrix
        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.STUDENT_INSIGHTS_MATRIX, organization]
        })
      ])
    } finally {
      setLocalRefreshing(false)
      setIsRefreshing?.(false)
    }
  }

  return (
    <FiltersHeader
      filtersDefinition={FILTER_DEFINITION}
      filtersData={filterData}
      header="All Assignments"
      calendarComponent={<AssignmentCalendar numberOfMonths={2} />}
      onRefresh={handleRefresh}
      isRefreshing={isRefreshing}
      {...filterProps}
    />
  )
}
