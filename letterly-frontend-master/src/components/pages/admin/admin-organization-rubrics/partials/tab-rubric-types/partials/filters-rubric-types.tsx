import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'
import { AddRubricType } from '@/components/pages/admin/admin-organization-rubrics/partials/tab-rubric-types/partials/dialog-rubric-types/dialog-add-rubric-type'

export const FiltersRubricTypes: React.FC<FiltersContextValue> = (props) => {
  return (
    <FiltersHeader
      filtersDefinition={[]}
      filtersData={{}}
      headerComponent={<AddRubricType />}
      isFiltersVisible={false}
      {...props}
    />
  )
}
