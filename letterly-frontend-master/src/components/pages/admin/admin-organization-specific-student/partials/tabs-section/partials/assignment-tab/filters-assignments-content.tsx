import { FiltersContent } from '@/components/common/filters'
import { FilterData, FilterDefinition } from '@/components/common/filters/types'
import { FilterValues, SetQueryParamFn } from '@/context/filters/types'
import React from 'react'

interface FiltersAssignmentsContentProps {
  filtersDefinition: FilterDefinition[]
  filtersData: FilterData
  filterValues: Record<string, any>
  setFilterValues: SetQueryParamFn<FilterValues>
  resetFilters: (localIgnoredParams?: string[]) => Promise<void>
}

export const FiltersAssignmentsContent: React.FC<FiltersAssignmentsContentProps> = ({
  filtersDefinition,
  filtersData,
  filterValues,
  setFilterValues,
  resetFilters
}) => {
  return (
    <FiltersContent
      filtersDefinition={filtersDefinition}
      filtersData={filtersData}
      filterValues={filterValues}
      setFilterValues={setFilterValues}
      resetFilters={resetFilters}
    />
  )
}
