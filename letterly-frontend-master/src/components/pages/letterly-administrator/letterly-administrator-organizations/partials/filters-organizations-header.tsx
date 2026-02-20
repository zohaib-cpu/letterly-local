import { AddOrganization } from '@/components/pages/letterly-administrator/letterly-administrator-organizations/partials/organization-dialog'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import React from 'react'
import { FiltersContextValue } from '@/context/filters/types'

export const FiltersOrganizationsHeader: React.FC<FiltersContextValue> = (props) => {
  return (
    <FiltersHeader
      filtersDefinition={[]}
      filtersData={{}}
      header={'Organizations'}
      isSearchVisible={false}
      isFiltersVisible={false}
      headerComponent={<AddOrganization />}
      {...props}
    />
  )
}
