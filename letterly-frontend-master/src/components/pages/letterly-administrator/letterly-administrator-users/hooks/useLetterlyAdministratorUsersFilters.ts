import { useFiltersAdmin } from '@/services/query/useFiltersAdmin'
import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { FILTERS_DATA } from '@/components/pages/letterly-administrator/letterly-administrator-users/consts'

export const useLetterlyAdministratorUsersFilters = () => {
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
