import { FILTERS_DEFINITION } from '@/components/pages/admin/admin-organization-activity-history/consts'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { useAdminAllAssignmentsFilters } from '@/components/pages/admin/admin-organization-activity-history/hooks/useAdminAllAssignmentsFilters'
import React from 'react'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersAllAssignments: React.FC<FiltersContextValue> = (props) => {
  const filterData = useAdminAllAssignmentsFilters()

  return (
    <FiltersHeader filtersDefinition={FILTERS_DEFINITION} filtersData={filterData} {...props} />
  )
}
