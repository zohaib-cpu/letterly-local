import { FILTERS_DEFINITION } from '@/components/pages/admin/admin-organization-students/consts'
import React from 'react'
import { InputText } from '@/components/common/form/components/form-text'
import { FiltersLayoutProvider, FiltersTrigger } from '@/components/common/filters'
import { FiltersStudentsContent } from './filters-students-content'
import { FiltersContextValue } from '@/context/filters/types'
import { useAdminStudentsFilters } from '@/components/pages/admin/admin-organization-students/hooks/useAdminStudentsFilters'
import { DialogCreateStudent } from './dialog-students/dialog-create-student'

export const FiltersStudentsHeader: React.FC<FiltersContextValue> = (props) => {
  const { filterValues, setFilterValues, search, setSearch, resetFilters } = props

  const filtersData = useAdminStudentsFilters()

  return (
    <FiltersLayoutProvider className="w-full space-y-4">
      <div className="flex flex-row justify-between items-center">
        <h1 className="text-3xl font-medium">Students</h1>
        <div className="flex items-center justify-end gap-x-2">
          <InputText
            placeholder="Search students..."
            defaultValue={search}
            variant="search"
            onChange={(e) => setSearch(e.target.value)}
          />
          <FiltersTrigger filtersValues={filterValues} />
          <DialogCreateStudent />
        </div>
      </div>
      <FiltersStudentsContent
        filtersDefinition={FILTERS_DEFINITION}
        filtersData={filtersData}
        filterValues={filterValues}
        setFilterValues={setFilterValues}
        resetFilters={resetFilters}
      />
    </FiltersLayoutProvider>
  )
}
