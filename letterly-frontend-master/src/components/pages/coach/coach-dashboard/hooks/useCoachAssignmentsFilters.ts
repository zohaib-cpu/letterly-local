import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { useFiltersCoach } from '@/services/query/useFiltersCoach'
import { useFiltersCoachLessons } from '@/hooks/infiniteDynamicFilters/useFiltersCoachLessons'
import { useFiltersCoachStudents } from '@/hooks/infiniteDynamicFilters/useFiltersCoachStudents'
import { useFiltersCoachWeekNumber } from '@/hooks/infiniteDynamicFilters/useFiltersCoachWeekNumber'

export const useCoachAssignmentsFilters = () => {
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

  const {
    isError: isWeekNumberError,
    error: weekNumberError,
    isInitialLoad: weekNumberInitialLoad,
    isLoading: isWeekNumberLoading,
    isFetching: isWeekNumberFetching,
    fetchNextPage: weekNumberFetchNextPage,
    hasNextPage: weekNumberHasNextPage,
    infiniteData: weekNumberInfiniteData,
    handleSearch: weekNumberHandleSearch
  } = useFiltersCoachWeekNumber(organization)

  const {
    data: filtersData,
    isPending: isFiltersPending,
    isError: isFiltersError,
    error: filtersError
  } = useFiltersCoach([{ organization }])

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
    dueDateWeek: {
      isError: isWeekNumberError,
      error: weekNumberError,
      isInitialLoad: weekNumberInitialLoad,
      isLoading: isWeekNumberLoading,
      isFetching: isWeekNumberFetching,
      fetchNextPage: weekNumberFetchNextPage,
      hasNextPage: weekNumberHasNextPage,
      data: weekNumberInfiniteData,
      handleSearch: weekNumberHandleSearch
    },
    assignmentType: {
      data: filtersData?.assignmentTypeSelectOptions,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: filtersError
    },
    assignmentClassification: {
      data: filtersData?.assignmentClassificationSelectOption,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: filtersError
    },
    assignmentStatus: {
      data: filtersData?.assignmentStatusSelectOption,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: filtersError
    }
  }

  return filterData
}
