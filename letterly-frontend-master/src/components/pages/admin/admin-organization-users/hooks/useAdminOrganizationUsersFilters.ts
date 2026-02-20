import { useFiltersAdmin } from '@/services/query/useFiltersAdmin'
import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { FILTERS_DATA } from '@/components/pages/admin/admin-organization-users/consts'

export const useAdminOrganizationUsersFilters = () => {
  const { organization } = useOrganization()

  const {
    data: dataFilters,
    isPending: isFiltersPending,
    isError: isFiltersError,
    error: errorFilters
  } = useFiltersAdmin([{ organization, includeInactive: 'false' }])

  const filtersData: FilterData = {
    userTypeId: {
      data: dataFilters?.userTypes,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: errorFilters
    },
    userRoleTypeId: {
      data: dataFilters?.userRoleTypes,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: errorFilters
    },
    ...FILTERS_DATA
  }

  return filtersData
}
