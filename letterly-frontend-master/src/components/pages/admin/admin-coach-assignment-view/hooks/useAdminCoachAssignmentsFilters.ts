import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { useFiltersCoach } from '@/services/query/useFiltersCoach'
import { useFiltersAdminLessons } from '@/hooks/infiniteDynamicFilters/useFIltersAdminLessons'
import { useFiltersAdminStudents } from '@/hooks/infiniteDynamicFilters/useFiltersAdminStudents'
import { useFiltersAdminCoaches } from '@/hooks/infiniteDynamicFilters/useFiltersAdminCoaches'
import { useClassesWithProgramCourse } from '@/hooks/useClassesWithProgramCourse'

export const useAdminCoachAssignmentsFilters = () => {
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
    isError: isStudentsError,
    error: studentsError,
    isInitialLoad: studentsInitialLoad,
    isLoading: isStudentsLoading,
    isFetching: isStudentsFetching,
    fetchNextPage: studentsFetchNextPage,
    hasNextPage: studentsHasNextPage,
    infiniteData: studentsInfiniteData,
    handleSearch: studentsHandleSearch
  } = useFiltersAdminStudents(organization)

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
    handleSearch: classesWithProgramCourseHandleSearch,
    fetchNextPage: classesWithProgramCourseFetchNextPage,
    hasNextPage: classesWithProgramCourseHasNextPage,
    isInitialLoad: classesWithProgramCourseInitialLoad,
    isFetching: isClassesWithProgramCourseFetching,
    isLoading: isClassesWithProgramCourseLoading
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
      handleSearch: classesWithProgramCourseHandleSearch,
      fetchNextPage: classesWithProgramCourseFetchNextPage,
      hasNextPage: classesWithProgramCourseHasNextPage,
      isInitialLoad: classesWithProgramCourseInitialLoad,
      isFetching: isClassesWithProgramCourseFetching,
      isLoading: isClassesWithProgramCourseLoading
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
    }
  }

  return filterData
}
