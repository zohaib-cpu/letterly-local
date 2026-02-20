import {
  FILTERS_DATA,
  FILTERS_DEFINITION
} from '@/components/pages/admin/admin-organization-classes/consts'
import { DialogClassCreate } from '@/components/pages/admin/admin-organization-classes/partials/dialog-class/dialog-class-create'
import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersClassesHeader: React.FC<FiltersContextValue> = (props) => {
  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={FILTERS_DATA}
      header={'Classes'}
      headerComponent={<DialogClassCreate />}
      {...props}
    />
  )
}
