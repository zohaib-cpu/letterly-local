import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FILTERS_DEFINITION } from '@/components/pages/shared/shared-notifications/consts'
import { useNotificationsFilters } from '@/components/pages/shared/shared-notifications/hooks/useNotificationsFilters'
import { FiltersContextValue } from '@/context/filters/types'
import React from 'react'

export const FiltersEmailActivityHeader: React.FC<FiltersContextValue> = (props) => {
  const filtersData = useNotificationsFilters()

  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={filtersData}
      isSearchVisible={false}
      {...props}
    />
  )
}
