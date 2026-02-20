import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { useFiltersCoachLessons } from '@/hooks/infiniteDynamicFilters/useFiltersCoachLessons'
import { useFiltersCoachStudents } from '@/hooks/infiniteDynamicFilters/useFiltersCoachStudents'
import { FILTERS_DATA } from '@/components/pages/coach/coach-activity-history/consts'

export const useCoachActivityHistoryFilters = () => {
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
  } = useFiltersCoachLessons(organization)

  const {
    isError: isStudentsError,
    error: studentsError,
    isInitialLoad: studentsInitialLoad,
    isLoading: isStudentsLoading,
    isFetching: isStudentsFetching,
    fetchNextPage: studentsFetchNextPage,
    hasNextPage: studentsHasNextPage,
    infiniteData: studentsInfiniteData,
    handleSearch: studentsHandleSearch
  } = useFiltersCoachStudents(organization)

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
    student: {
      isError: isStudentsError,
      error: studentsError,
      isInitialLoad: studentsInitialLoad,
      isLoading: isStudentsLoading,
      isFetching: isStudentsFetching,
      fetchNextPage: studentsFetchNextPage,
      hasNextPage: studentsHasNextPage,
      data: studentsInfiniteData,
      handleSearch: studentsHandleSearch
    },
    ...FILTERS_DATA
  }

  return filterData
}
