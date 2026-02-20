import { useFiltersAdminClasses } from '@/hooks/infiniteDynamicFilters/useFiltersAdminClasses'
import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'

export const useAdminCoachesFilters = () => {
  const { organization } = useOrganization()

  const {
    isError: isClassesError,
    error: classesError,
    isInitialLoad: classesInitialLoad,
    isLoading: isClassesLoading,
    isFetching: isClassesFetching,
    fetchNextPage: classesFetchNextPage,
    hasNextPage: classesHasNextPage,
    infiniteData: classesInfiniteData,
    handleSearch: classesHandleSearch
  } = useFiltersAdminClasses(organization)

  const filtersData: FilterData = {
    classIds: {
      isError: isClassesError,
      error: classesError,
      isInitialLoad: classesInitialLoad,
      isLoading: isClassesLoading,
      isFetching: isClassesFetching,
      fetchNextPage: classesFetchNextPage,
      hasNextPage: classesHasNextPage,
      data: classesInfiniteData || [],
      handleSearch: classesHandleSearch
    }
  }

  return filtersData
}
