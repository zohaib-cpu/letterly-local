import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { useFiltersCoach } from '@/services/query/useFiltersCoach'
import { useFiltersAdminLessons } from '@/hooks/infiniteDynamicFilters/useFIltersAdminLessons'
import { useFiltersAdminCoaches } from '@/hooks/infiniteDynamicFilters/useFiltersAdminCoaches'
import { useClassesWithProgramCourse } from '@/hooks/useClassesWithProgramCourse'

export const useAdminOrganizationAssignmentsFilters = () => {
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
  } = useFiltersAdminLessons(organization)

  const {
    isError: isCoachesError,
    error: coachesError,
    isInitialLoad: coachesInitialLoad,
    isLoading: isCoachesLoading,
    isFetching: isCoachesFetching,
    fetchNextPage: coachesFetchNextPage,
    hasNextPage: coachesHasNextPage,
    infiniteData: coachesInfiniteData,
    handleSearch: coachesHandleSearch
  } = useFiltersAdminCoaches(organization)

  const {
    data: filtersData,
    isPending: isFiltersPending,
    isError: isFiltersError,
    error: filtersError
  } = useFiltersCoach([{ organization }])

  const {
    data: classesWithProgramCourseData,
    isPending: isClassesWithProgramCoursePending,
    isError: isClassesWithProgramCourseError,
    error: classesWithProgramCourseError,
    handleSearch: classesWithProgramCourseHandleSearch
  } = useClassesWithProgramCourse()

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
    coach: {
      isError: isCoachesError,
      error: coachesError,
      isInitialLoad: coachesInitialLoad,
      isLoading: isCoachesLoading,
      isFetching: isCoachesFetching,
      fetchNextPage: coachesFetchNextPage,
      hasNextPage: coachesHasNextPage,
      data: coachesInfiniteData,
      handleSearch: coachesHandleSearch
    },
    classWithProgramCourse: {
      data: classesWithProgramCourseData,
      isPending: isClassesWithProgramCoursePending,
      isError: isClassesWithProgramCourseError,
      error: classesWithProgramCourseError,
      handleSearch: classesWithProgramCourseHandleSearch
    },
    assignmentType: {
      data: filtersData?.assignmentTypeSelectOptions,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: filtersError
    },
    assignmentStatus: {
      data: filtersData?.assignmentStatusSelectOption,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: filtersError
    },
    lastUpdatedDate: {
      // Date range filter doesn't need specific data, just placeholder
      data: [],
      isPending: false,
      isError: false,
      error: null
    }
  }

  return filterData
}
