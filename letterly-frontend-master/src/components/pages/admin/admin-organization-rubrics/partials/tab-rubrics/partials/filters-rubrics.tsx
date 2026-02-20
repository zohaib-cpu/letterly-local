import { AddRubricName } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubrics/partials/rubric-names-dialog/add-rubric-name'
import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersRubrics: React.FC<FiltersContextValue> = (props) => {
  return (
    <FiltersHeader
      filtersDefinition={[]}
      filtersData={{}}
      headerComponent={<AddRubricName />}
      isFiltersVisible={false}
      isSearchVisible={false}
      {...props}
    />
  )
}
