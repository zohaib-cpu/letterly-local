import React from 'react'
import { FILTERS_DEFINITION } from '@/components/pages/coach/coach-activity-history/consts'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { useCoachActivityHistoryFilters } from '@/components/pages/coach/coach-activity-history/hooks/useCoachActivityHistoryFilters'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersActivityHistoryHeader: React.FC<FiltersContextValue> = (props) => {
  const filtersData = useCoachActivityHistoryFilters()

  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={filtersData}
      header={'Activity History'}
      {...props}
    />
  )
}
