import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { useFiltersCoach } from '@/services/query/useFiltersCoach'
import { useFiltersAdminCoaches } from '@/hooks/infiniteDynamicFilters/useFiltersAdminCoaches'
import { useClassesWithProgramCourse } from '@/hooks/useClassesWithProgramCourse'

export const useAdminStudentAssignmentsFilters = () => {
  const { organization } = useOrganization()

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
    data: coachFiltersData,
    isPending: isCoachFiltersPending,
    isError: isCoachFiltersError,
    error: coachFiltersError
  } = useFiltersCoach([{ organization }])

  const {
    data: classesWithProgramCourseData,
    isPending: isClassesWithProgramCoursePending,
    isError: isClassesWithProgramCourseError,
    error: classesWithProgramCourseError,
    handleSearch: classesWithProgramCourseHandleSearch
  } = useClassesWithProgramCourse()

  const filterData: FilterData = {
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
    assignmentType: {
      data: coachFiltersData?.assignmentTypeSelectOptions || [],
      isPending: isCoachFiltersPending,
      isError: isCoachFiltersError,
      error: coachFiltersError
    },
    assignmentOverallStatusType: {
      data: coachFiltersData?.assignmentStatusSelectOption || [],
      isPending: isCoachFiltersPending,
      isError: isCoachFiltersError,
      error: coachFiltersError
    },
    classWithProgramCourse: {
      data: classesWithProgramCourseData,
      isPending: isClassesWithProgramCoursePending,
      isError: isClassesWithProgramCourseError,
      error: classesWithProgramCourseError,
      handleSearch: classesWithProgramCourseHandleSearch
    }
  }

  return filterData
}
