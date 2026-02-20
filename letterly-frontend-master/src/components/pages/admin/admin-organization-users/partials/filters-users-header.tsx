import { DialogCreateUser } from '@/components/pages/admin/admin-organization-users/partials/dialog-users/dialog-create-user'
import React from 'react'
import { FiltersHeader } from '@/components/common/filters/partials/filters-header'
import { FiltersContextValue } from '@/context/filters/types'
import { FILTERS_DEFINITION } from '@/components/pages/admin/admin-organization-users/consts'
import { useAdminOrganizationUsersFilters } from '@/components/pages/admin/admin-organization-users/hooks/useAdminOrganizationUsersFilters'

export const FiltersUsersHeader: React.FC<FiltersContextValue> = (props) => {
  const filtersData = useAdminOrganizationUsersFilters()

  return (
    <FiltersHeader
      filtersDefinition={FILTERS_DEFINITION}
      filtersData={filtersData}
      header={'All Users'}
      searchPlaceholder="Search users..."
      headerComponent={<DialogCreateUser />}
      {...props}
    />
  )
}
