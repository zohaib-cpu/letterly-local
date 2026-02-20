import { useFiltersAdminCoaches } from '@/hooks/infiniteDynamicFilters/useFiltersAdminCoaches'
import { useFiltersAdminClasses } from '@/hooks/infiniteDynamicFilters/useFiltersAdminClasses'
import { useFiltersAdminPrograms } from '@/hooks/infiniteDynamicFilters/useFiltersAdminPrograms'
import { useFiltersAdminCourses } from '@/hooks/infiniteDynamicFilters/useFiltersAdminCourses'
import { useFiltersAdmin } from '@/services/query/useFiltersAdmin'
import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { useFiltersContext } from '@/context/filters/filters-provider'
import { useMemo } from 'react'

export const useAdminStudentsFilters = (pendingFilters?: Record<string, any>) => {
  const { organization } = useOrganization()
  const { filterValues } = useFiltersContext()

  const filtersForCascading = pendingFilters || filterValues

  const selectedProgramIds = useMemo(() => {
    return Array.isArray(filtersForCascading.programIds)
      ? (filtersForCascading.programIds as (string | number)[]).map((id) =>
          typeof id === 'string' ? parseInt(id, 10) : id
        )
      : []
  }, [filtersForCascading.programIds])

  const selectedCourseIds = useMemo(() => {
    return Array.isArray(filtersForCascading.courseIds)
      ? (filtersForCascading.courseIds as (string | number)[]).map((id) =>
          typeof id === 'string' ? parseInt(id, 10) : id
        )
      : []
  }, [filtersForCascading.courseIds])

  const selectedClassIds = useMemo(() => {
    return Array.isArray(filtersForCascading.classIds)
      ? (filtersForCascading.classIds as (string | number)[]).map((id) =>
          typeof id === 'string' ? parseInt(id, 10) : id
        )
      : []
  }, [filtersForCascading.classIds])

  const {
    isError: isProgramsError,
    error: programsError,
    isInitialLoad: programsInitialLoad,
    isLoading: isProgramsLoading,
    isFetching: isProgramsFetching,
    fetchNextPage: programsFetchNextPage,
    hasNextPage: programsHasNextPage,
    infiniteData: programsInfiniteData,
    handleSearch: programsHandleSearch
  } = useFiltersAdminPrograms(organization)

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
  } = useFiltersAdminCourses(organization, {
    programId: selectedProgramIds.length > 0 ? selectedProgramIds : undefined
  })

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
  } = useFiltersAdminClasses(organization, {
    courseId: selectedCourseIds.length > 0 ? selectedCourseIds : undefined
  })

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
  } = useFiltersAdminCoaches(organization, {
    includeNoCoach: true,
    classId: selectedClassIds.length > 0 ? selectedClassIds : undefined
  })

  const {
    data: dataFilters,
    isPending: isFiltersPending,
    isError: isFiltersError,
    error: errorFilters
  } = useFiltersAdmin([{ organization, includeInactive: 'false' }])

  const filtersData: FilterData = {
    programIds: {
      isError: isProgramsError,
      error: programsError,
      isInitialLoad: programsInitialLoad,
      isLoading: isProgramsLoading,
      isFetching: isProgramsFetching,
      fetchNextPage: programsFetchNextPage,
      hasNextPage: programsHasNextPage,
      data: programsInfiniteData || [],
      handleSearch: programsHandleSearch
    },
    courseIds: {
      isError: isCoursesError,
      error: coursesError,
      isInitialLoad: coursesInitialLoad,
      isLoading: isCoursesLoading,
      isFetching: isCoursesFetching,
      fetchNextPage: coursesFetchNextPage,
      hasNextPage: coursesHasNextPage,
      data: coursesInfiniteData || [],
      handleSearch: coursesHandleSearch
    },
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
    },
    coachIds: {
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

    assignmentStatusIds: {
      data: dataFilters?.assignmentStatus,
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: errorFilters
    },
    userLinkStatus: {
      data: dataFilters?.userLinkStatus || [],
      isPending: isFiltersPending,
      isError: isFiltersError,
      error: errorFilters
    }
  }

  return filtersData
}
