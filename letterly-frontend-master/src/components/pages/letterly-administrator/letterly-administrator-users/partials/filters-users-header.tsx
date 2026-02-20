import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'
import { FILTERS_DEFINITION } from '@/components/pages/letterly-administrator/letterly-administrator-users/consts'
import { DialogCreateUser } from '@/components/pages/letterly-administrator/letterly-administrator-users/partials/dialog-users/dialog-create-user'
import { useLetterlyAdministratorUsersFilters } from '@/components/pages/letterly-administrator/letterly-administrator-users/hooks/useLetterlyAdministratorUsersFilters'

export const FiltersUsersHeader: React.FC<FiltersContextValue> = (props) => {
  const filtersData = useLetterlyAdministratorUsersFilters()

  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={filtersData}
      header={'Users'}
      headerComponent={<DialogCreateUser />}
      searchPlaceholder="Search users..."
      {...props}
    />
  )
}
