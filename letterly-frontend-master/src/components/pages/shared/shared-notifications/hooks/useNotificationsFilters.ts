import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { useFilters } from '@/services/query/useFilters'

export const useNotificationsFilters = () => {
  const { organization } = useOrganization()
  const { data, isPending, isError, error } = useFilters([{ organization }])

  // For each tab notification tab should be different hook - to be implemented when BE rdy
  const filterData: FilterData = {
    recordTypeId: {
      data: data?.eventRecordTypes,
      isPending,
      isError,
      error
    }
  }

  return filterData
}
