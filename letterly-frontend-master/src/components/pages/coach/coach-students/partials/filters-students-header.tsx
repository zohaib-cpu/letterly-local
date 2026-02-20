import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import React from 'react'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersStudentsHeader: React.FC<FiltersContextValue> = (props) => {
  return (
    <FiltersHeader
      filtersDefinition={[]}
      filtersData={{}}
      header={'My Students'}
      isFiltersVisible={false}
      isSearchVisible={false}
      {...props}
    />
  )
}
