import { useOrganization } from '@/hooks/useOrganization'
import { FilterData } from '@/components/common/filters/types'
import { useFiltersAdminLessons } from '@/hooks/infiniteDynamicFilters/useFIltersAdminLessons'
import { useFiltersAdminClasses } from '@/hooks/infiniteDynamicFilters/useFiltersAdminClasses'
import { useFiltersAdminAssignments } from '@/hooks/infiniteDynamicFilters/useFiltersAdminAssignments'
import { useFiltersKnowledgePointsClassifications } from '@/hooks/infiniteDynamicFilters/useFiltersKnowledgePointsClassifications'

export const useAdminKnowledgePointsOwnersFilters = () => {
  const { organization } = useOrganization()

  const {
    isError: isKpError,
    error: kpError,
    isInitialLoad: kpInitialLoad,
    isLoading: isKpLoading,
    isFetching: isKpFetching,
    fetchNextPage: kpFetchNextPage,
    hasNextPage: kpHasNextPage,
    infiniteData: kpInfiniteData,
    handleSearch: kpHandleSearch
  } = useFiltersKnowledgePointsClassifications(organization)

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

  const {
    isError: isAssignmentsError,
    error: assignmentsError,
    isInitialLoad: assignmentsInitialLoad,
    isLoading: isAssignmentsLoading,
    isFetching: isAssignmentsFetching,
    fetchNextPage: assignmentsFetchNextPage,
    hasNextPage: assignmentsHasNextPage,
    infiniteData: assignmentsInfiniteData,
    handleSearch: assignmentsHandleSearch
  } = useFiltersAdminAssignments(organization)

  const filtersData: FilterData = {
    knowledgePointClassificationId: {
      isError: isKpError,
      error: kpError,
      isInitialLoad: kpInitialLoad,
      isLoading: isKpLoading,
      isFetching: isKpFetching,
      fetchNextPage: kpFetchNextPage,
      hasNextPage: kpHasNextPage,
      data: kpInfiniteData,
      handleSearch: kpHandleSearch
    },
    classId: {
      isError: isClassesError,
      error: classesError,
      isInitialLoad: classesInitialLoad,
      isLoading: isClassesLoading,
      isFetching: isClassesFetching,
      fetchNextPage: classesFetchNextPage,
      hasNextPage: classesHasNextPage,
      data: classesInfiniteData,
      handleSearch: classesHandleSearch
    },
    classTopicId: {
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
    assignmentId: {
      isError: isAssignmentsError,
      error: assignmentsError,
      isInitialLoad: assignmentsInitialLoad,
      isLoading: isAssignmentsLoading,
      isFetching: isAssignmentsFetching,
      fetchNextPage: assignmentsFetchNextPage,
      hasNextPage: assignmentsHasNextPage,
      data: assignmentsInfiniteData,
      handleSearch: assignmentsHandleSearch
    }
  }

  return filtersData
}
