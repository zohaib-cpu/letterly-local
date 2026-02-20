import React from 'react'

import { FILTERS_DATA, FILTERS_DEFINITION } from '@/components/pages/coach/coach-classroom/consts'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersClassroomHeader: React.FC<FiltersContextValue> = (props) => {
  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={FILTERS_DATA}
      header={'Classes'}
      {...props}
    />
  )
}
