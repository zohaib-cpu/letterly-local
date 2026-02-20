import { ASSIGNMENT_FILTERS_DEFINITION } from './consts'
import React from 'react'
import { InputText } from '@/components/common/form/components/form-text'
import { FiltersLayoutProvider, FiltersTrigger } from '@/components/common/filters'
import { FiltersAssignmentsContent } from './filters-assignments-content'
import { FiltersContextValue } from '@/context/filters/types'
import { useAdminStudentAssignmentsFilters } from './hooks/useAdminStudentAssignmentsFilters'

export const FiltersAssignmentsHeader: React.FC<FiltersContextValue> = (props) => {
  const { filterValues, setFilterValues, search, setSearch, resetFilters } = props

  const filtersData = useAdminStudentAssignmentsFilters()

  return (
    <FiltersLayoutProvider className="w-full space-y-4">
      <div className="flex flex-row justify-between items-center">
        <div className="flex items-center justify-end gap-x-2 ml-auto">
          <InputText
            placeholder="Search assignments..."
            defaultValue={search}
            variant="search"
            onChange={(e) => setSearch(e.target.value)}
          />
          <FiltersTrigger filtersValues={filterValues} />
        </div>
      </div>
      <FiltersAssignmentsContent
        filtersDefinition={ASSIGNMENT_FILTERS_DEFINITION}
        filtersData={filtersData}
        filterValues={filterValues}
        setFilterValues={setFilterValues}
        resetFilters={resetFilters}
      />
    </FiltersLayoutProvider>
  )
}
