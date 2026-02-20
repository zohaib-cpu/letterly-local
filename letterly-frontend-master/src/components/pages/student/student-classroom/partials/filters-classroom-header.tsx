'use client'

import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersClassroomHeader: React.FC<FiltersContextValue> = (props) => {
  return (
    <FiltersHeader
      filtersData={{}}
      filtersDefinition={[]}
      header="All Classes"
      isFiltersVisible={false}
      isSearchVisible={false}
      {...props}
    />
  )
}
