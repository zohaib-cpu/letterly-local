import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { useFiltersKnowledgePointsClassifications } from '@/hooks/infiniteDynamicFilters/useFiltersKnowledgePointsClassifications'

export const useAdminKnowledgePointsFilters = () => {
  const { organization } = useOrganization()

  const {
    isError: isKpError,
    error: kpError,
    isInitialLoad: kpInitialLoad,
    isLoading: isKpLoading,
    isFetching: isKpFetching,
    fetchNextPage: kpFetchNextPage,
    hasNextPage: kpHasNextPage,
    infiniteData: kpInfiniteData,
    handleSearch: kpHandleSearch
  } = useFiltersKnowledgePointsClassifications(organization)

  const filtersData: FilterData = {
    knowledgePointClassificationId: {
      isError: isKpError,
      error: kpError,
      isInitialLoad: kpInitialLoad,
      isLoading: isKpLoading,
      isFetching: isKpFetching,
      fetchNextPage: kpFetchNextPage,
      hasNextPage: kpHasNextPage,
      data: kpInfiniteData,
      handleSearch: kpHandleSearch
    }
  }

  return filtersData
}
