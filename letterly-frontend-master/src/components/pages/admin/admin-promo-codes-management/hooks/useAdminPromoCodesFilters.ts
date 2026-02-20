import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { useFiltersAdminCourses } from '@/hooks/infiniteDynamicFilters/useFiltersAdminCourses'
import { FILTERS_DATA } from '../consts'

export const useAdminPromoCodesFilters = () => {
  const { organization } = useOrganization()

  const {
    isError: isCoursesError,
    error: coursesError,
    isInitialLoad: coursesInitialLoad,
    isLoading: isCoursesLoading,
    isFetching: isCoursesFetching,
    fetchNextPage: coursesFetchNextPage,
    hasNextPage: coursesHasNextPage,
    infiniteData: coursesInfiniteData,
    handleSearch: coursesHandleSearch
  } = useFiltersAdminCourses(organization)

  const filtersData: FilterData = {
    course: {
      isError: isCoursesError,
      error: coursesError,
      isInitialLoad: coursesInitialLoad,
      isLoading: isCoursesLoading,
      isFetching: isCoursesFetching,
      fetchNextPage: coursesFetchNextPage,
      hasNextPage: coursesHasNextPage,
      data: coursesInfiniteData,
      handleSearch: coursesHandleSearch
    },
    ...FILTERS_DATA
  }

  return filtersData
}
