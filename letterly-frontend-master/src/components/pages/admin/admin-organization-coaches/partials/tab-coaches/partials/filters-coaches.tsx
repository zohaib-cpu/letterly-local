import { AddNewCoach } from '@/components/pages/admin/admin-organization-coaches/partials/coach-dialog/add-new-coach'
import { FILTERS_DEFINITION } from '@/components/pages/admin/admin-organization-coaches/partials/tab-coaches/consts'
import React from 'react'
import { useAdminCoachesFilters } from '@/components/pages/admin/admin-organization-coaches/partials/tab-coaches/hooks/useAdminCoachesFilters'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersCoaches: React.FC<FiltersContextValue> = (props) => {
  const filterData = useAdminCoachesFilters()

  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={filterData}
      headerComponent={<AddNewCoach />}
      {...props}
    />
  )
}
