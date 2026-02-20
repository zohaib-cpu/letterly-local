import { useFiltersAdminCoaches } from '@/hooks/infiniteDynamicFilters/useFiltersAdminCoaches'
import { useFiltersAdmin } from '@/services/query/useFiltersAdmin'
import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { useFiltersAdminLessons } from '@/hooks/infiniteDynamicFilters/useFIltersAdminLessons'
import { useFiltersAdminStudents } from '@/hooks/infiniteDynamicFilters/useFiltersAdminStudents'
import { useClassesWithProgramCourse } from '@/hooks/useClassesWithProgramCourse'

export const useAdminAllAssignmentsFilters = () => {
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
    data: dataFilters,
    isPending: isFiltersPending,
    isError: isFiltersError,
    error: errorFilters
  } = useFiltersAdmin([{ organization, includeInactive: 'false' }])

  const {
    data: classesWithProgramCourseData,
    isPending: isClassesWithProgramCoursePending,
    isError: isClassesWithProgramCourseError,
    error: classesWithProgramCourseError,
    handleSearch: classesWithProgramCourseHandleSearch
  } = useClassesWithProgramCourse()

  const filtersData: FilterData = {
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
      data: coachesInfiniteData || [],
      handleSearch: coachesHandleSearch
    },
    classTopic: {
      isError: isLessonsError,
      error: lessonsError,
      isInitialLoad: lessonsInitialLoad,
      isLoading: isLessonsLoading,
      isFetching: isLessonsFetching,
      fetchNextPage: lessonsFetchNextPage,
      hasNextPage: lessonsHasNextPage,
      data: lessonsInfiniteData || [],
      handleSearch: lessonsHandleSearch
    },
    submissionUsageType: {
      data: dataFilters?.submissionUsageType,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: errorFilters
    },
    allowedForPublication: {
      data: [
        {
          label: 'Yes',
          value: true,
          id: 'allowed'
        },
        {
          label: 'No',
          value: false,
          id: 'not_allowed'
        }
      ]
    },
    completed: {
      data: [
        {
          label: 'Yes',
          value: true,
          id: 'completed'
        },
        {
          label: 'No',
          value: false,
          id: 'not_completed'
        }
      ]
    },
    approvedForPublication: {
      data: [
        {
          label: 'Yes',
          value: true,
          id: 'approved'
        },
        {
          label: 'No',
          value: false,
          id: 'not_approved'
        }
      ]
    },
    published: {
      data: [
        { label: 'Yes', value: true, id: 'published' },
        { label: 'No', value: false, id: 'not_published' }
      ]
    },
    classWithProgramCourse: {
      data: classesWithProgramCourseData,
      isPending: isClassesWithProgramCoursePending,
      isError: isClassesWithProgramCourseError,
      error: classesWithProgramCourseError,
      handleSearch: classesWithProgramCourseHandleSearch
    }
  }

  return filtersData
}
