import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { FILTER_DATA } from '@/components/pages/student/student-activity-history/consts'
import { useFiltersStudentLessons } from '@/hooks/infiniteDynamicFilters/useFiltersStudentLessons'

export const useStudentActivityHistoryFilters = () => {
  const { organization } = useOrganization()
  const {
    isError: isLessonsError,
    error: lessonsError,
    isInitialLoad: lessonsInitialLoad,
    isLoading: isLessonsLoading,
    isFetching: isLessonsFetching,
    fetchNextPage: lessonsFetchNextPage,
    hasNextPage: lessonsHasNextPage,
    infiniteData: lessonsInfiniteData,
    handleSearch: lessonsHandleSearch
  } = useFiltersStudentLessons(organization)

  const filterData: FilterData = {
    classTopic: {
      isError: isLessonsError,
      error: lessonsError,
      isInitialLoad: lessonsInitialLoad,
      isLoading: isLessonsLoading,
      isFetching: isLessonsFetching,
      fetchNextPage: lessonsFetchNextPage,
      hasNextPage: lessonsHasNextPage,
      data: lessonsInfiniteData,
      handleSearch: lessonsHandleSearch
    },
    ...FILTER_DATA
  }

  return filterData
}
