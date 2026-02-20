import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FILTERS_DEFINITION } from '@/components/pages/admin/admin-coach-assignment-view/consts'
import React from 'react'
import { useAdminCoachAssignmentsFilters } from '@/components/pages/admin/admin-coach-assignment-view/hooks/useAdminCoachAssignmentsFilters'
import { FiltersContextValue } from '@/context/filters/types'
import { useQueryClient } from '@tanstack/react-query'
import { QUERY_KEY } from '@/data/tanstack-key'

interface FiltersAssignmentHeaderProps extends FiltersContextValue {
  setIsRefreshing?: (isRefreshing: boolean) => void
}

export const FiltersAssignmentHeader: React.FC<FiltersAssignmentHeaderProps> = (props) => {
  const { setIsRefreshing, ...filterProps } = props
  const filtersData = useAdminCoachAssignmentsFilters()
  const queryClient = useQueryClient()
  const [isRefreshing, setLocalRefreshing] = React.useState(false)

  const handleRefresh = async () => {
    if (isRefreshing) return
    setLocalRefreshing(true)
    setIsRefreshing?.(true)
    try {
      await queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.ADMIN_COACH_GLOBAL_ASSIGNMENTS]
      })
    } finally {
      setLocalRefreshing(false)
      setIsRefreshing?.(false)
    }
  }

  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={filtersData}
      header="Assignment History"
      searchPlaceholder="Search history..."
      onRefresh={handleRefresh}
      isRefreshing={isRefreshing}
      {...filterProps}
    />
  )
}
