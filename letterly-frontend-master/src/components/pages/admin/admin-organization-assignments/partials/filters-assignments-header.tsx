import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'
import { FILTERS_DEFINITION } from '@/components/pages/admin/admin-organization-assignments/consts'
import { useAdminOrganizationAssignmentsFilters } from '@/components/pages/admin/admin-organization-assignments/hooks/useAdminOrganizationAssignmentsFilters'
import { useQueryClient } from '@tanstack/react-query'
import { QUERY_KEY } from '@/data/tanstack-key'

interface FiltersAssignmentsHeaderProps extends FiltersContextValue {
  setIsRefreshing?: (isRefreshing: boolean) => void
}

export const FiltersAssignmentsHeader: React.FC<FiltersAssignmentsHeaderProps> = (props) => {
  const { setIsRefreshing, ...filterProps } = props
  const filtersData = useAdminOrganizationAssignmentsFilters()
  const queryClient = useQueryClient()
  const [isRefreshing, setLocalRefreshing] = React.useState(false)

  const handleRefresh = async () => {
    if (isRefreshing) return
    setLocalRefreshing(true)
    setIsRefreshing?.(true)
    try {
      await queryClient.invalidateQueries({
        queryKey: [QUERY_KEY.ADMIN_GLOBAL_ASSIGNMENTS]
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
      header={'Assignments'}
      searchPlaceholder="Search assignments..."
      onRefresh={handleRefresh}
      isRefreshing={isRefreshing}
      {...filterProps}
    />
  )
}
